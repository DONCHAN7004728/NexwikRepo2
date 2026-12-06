import { toNextJsHandler } from 'better-auth/next-js'
import { getAdminAuth } from '@/lib/admin-auth'

export const runtime = 'nodejs'

type Context = { params: Promise<{ all: string[] }> }

async function handle(request: Request, context: Context) {
  const path = (await context.params).all.join('/')
  const allowed = request.method === 'GET' ? path === 'get-session' : ['sign-in/email', 'sign-out'].includes(path)
  if (!allowed) return new Response('Not found', { status: 404 })
  try {
    const handlers = toNextJsHandler(await getAdminAuth())
    return request.method === 'GET' ? handlers.GET(request) : handlers.POST(request)
  } catch (error) {
    console.error('Admin authentication unavailable:', error instanceof Error ? error.message : 'Unknown error')
    return Response.json({ error: 'Authentication is temporarily unavailable.' }, { status: 503 })
  }
}

export const GET = handle
export const POST = handle
