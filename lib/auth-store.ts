import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto'
import { type Collection, type Document } from 'mongodb'
import { getMongoDb } from './mongodb'

const OTP_TTL_MS = 10 * 60 * 1000
const OTP_RESEND_MS = 30 * 1000
const OTP_MAX_ATTEMPTS = 5
export const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60

export class AuthError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
    this.name = 'AuthError'
  }
}

type AuthMode = 'signup' | 'signin'

export interface AuthStartInput {
  email: string
  mode: AuthMode
  name?: string
  entityType?: string
  consent: boolean
}

interface AuthUser extends Document {
  _id: string
  email: string
  name: string
  entityType: string
  consent: boolean
  createdAt: Date
  lastLoginAt: Date
}

interface OtpChallenge extends Document {
  _id: string
  otpHash: string
  mode: AuthMode
  name: string
  entityType: string
  consent: boolean
  attempts: number
  createdAt: Date
  sentAt: Date
  expiresAt: Date
}

interface AuthSession extends Document {
  _id: string
  email: string
  createdAt: Date
  expiresAt: Date
}

interface AuthCollections {
  users: Collection<AuthUser>
  challenges: Collection<OtpChallenge>
  sessions: Collection<AuthSession>
}

let collectionsPromise: Promise<AuthCollections> | undefined

async function getCollections(): Promise<AuthCollections> {
  collectionsPromise ??= (async () => {
    const db = await getMongoDb()
    const users = db.collection<AuthUser>('auth_users')
    const challenges = db.collection<OtpChallenge>('otp_challenges')
    const sessions = db.collection<AuthSession>('auth_sessions')

    await Promise.all([
      challenges.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ])

    return { users, challenges, sessions }
  })()

  try {
    return await collectionsPromise
  } catch (error) {
    collectionsPromise = undefined
    throw error
  }
}

export function generateOtp(): string {
  return String(randomInt(0, 1_000_000)).padStart(6, '0')
}

export function hashOtp(email: string, otp: string, secret: string): string {
  return createHmac('sha256', secret).update(`${email}:${otp}`).digest('hex')
}

export async function saveOtpChallenge(input: AuthStartInput, otpHash: string): Promise<void> {
  const { users, challenges } = await getCollections()
  const existingUser = await users.findOne({ _id: input.email })

  if (input.mode === 'signup' && existingUser) {
    throw new AuthError('An account already exists for this email.', 409)
  }
  if (input.mode === 'signin' && !existingUser) {
    throw new AuthError('No account was found for this email.', 404)
  }

  const now = new Date()
  const previous = await challenges.findOne({ _id: input.email })
  if (previous && now.getTime() - previous.sentAt.getTime() < OTP_RESEND_MS) {
    throw new AuthError('Please wait before requesting another code.', 429)
  }

  await challenges.replaceOne(
    { _id: input.email },
    {
      _id: input.email,
      otpHash,
      mode: input.mode,
      name: input.name || existingUser?.name || '',
      entityType: input.entityType || existingUser?.entityType || '',
      consent: input.consent || existingUser?.consent || false,
      attempts: 0,
      createdAt: now,
      sentAt: now,
      expiresAt: new Date(now.getTime() + OTP_TTL_MS),
    },
    { upsert: true },
  )
}

export async function removeOtpChallenge(email: string): Promise<void> {
  const { challenges } = await getCollections()
  await challenges.deleteOne({ _id: email })
}

export async function verifyOtpAndCreateSession(
  email: string,
  submittedOtpHash: string,
): Promise<{ token: string; user: AuthUser }> {
  const { users, challenges, sessions } = await getCollections()
  const now = new Date()
  const challenge = await challenges.findOne({ _id: email, expiresAt: { $gt: now } })

  if (!challenge) {
    throw new AuthError('The code has expired. Request a new one.', 400)
  }
  if (challenge.attempts >= OTP_MAX_ATTEMPTS) {
    await challenges.deleteOne({ _id: email })
    throw new AuthError('Too many attempts. Request a new code.', 429)
  }

  const expectedHash = Buffer.from(challenge.otpHash, 'hex')
  const actualHash = Buffer.from(submittedOtpHash, 'hex')
  const matches = expectedHash.length === actualHash.length && timingSafeEqual(expectedHash, actualHash)

  if (!matches) {
    const updated = await challenges.updateOne(
      { _id: email, otpHash: challenge.otpHash, attempts: { $lt: OTP_MAX_ATTEMPTS } },
      { $inc: { attempts: 1 } },
    )
    if (updated.matchedCount && challenge.attempts + 1 >= OTP_MAX_ATTEMPTS) {
      await challenges.deleteOne({ _id: email, otpHash: challenge.otpHash })
    }
    throw new AuthError('The code is incorrect or expired.', 400)
  }

  const consumed = await challenges.deleteOne({
    _id: email,
    otpHash: challenge.otpHash,
    expiresAt: { $gt: now },
  })
  if (!consumed.deletedCount) {
    throw new AuthError('The code has expired. Request a new one.', 400)
  }

  const loginAt = new Date()
  if (challenge.mode === 'signup') {
    try {
      await users.insertOne({
        _id: email,
        email,
        name: challenge.name,
        entityType: challenge.entityType,
        consent: challenge.consent,
        createdAt: loginAt,
        lastLoginAt: loginAt,
      })
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 11000) {
        throw new AuthError('An account already exists for this email.', 409)
      }
      throw error
    }
  }

  let user = await users.findOne({ _id: email })
  if (!user) {
    throw new AuthError('No account was found for this email.', 404)
  }

  await users.updateOne({ _id: email }, { $set: { lastLoginAt: loginAt } })
  user = { ...user, lastLoginAt: loginAt }

  const token = randomBytes(32).toString('base64url')
  const tokenHash = createHash('sha256').update(token).digest('hex')
  await sessions.insertOne({
    _id: tokenHash,
    email,
    createdAt: loginAt,
    expiresAt: new Date(loginAt.getTime() + SESSION_TTL_SECONDS * 1000),
  })

  return { token, user }
}

export async function getSessionUser(token: string): Promise<AuthUser | null> {
  const { users, sessions } = await getCollections()
  const tokenHash = createHash('sha256').update(token).digest('hex')
  const now = new Date()
  const session = await sessions.findOne({ _id: tokenHash, expiresAt: { $gt: now } })
  return session ? users.findOne({ _id: session.email }) : null
}

export async function removeSession(token: string): Promise<void> {
  const { sessions } = await getCollections()
  const tokenHash = createHash('sha256').update(token).digest('hex')
  await sessions.deleteOne({ _id: tokenHash })
}
