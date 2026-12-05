import { MongoClient, type Db } from 'mongodb'

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

let productionClientPromise: Promise<MongoClient> | undefined

function getClientPromise(uri: string): Promise<MongoClient> {
  if (process.env.NODE_ENV === 'development') {
    globalThis._mongoClientPromise ??= new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
    }).connect()
    return globalThis._mongoClientPromise
  }

  productionClientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 8000,
  }).connect()
  return productionClientPromise
}

export async function getMongoDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI?.trim()
  const databaseName = process.env.MONGODB_DB?.trim()

  if (!uri || !databaseName) {
    throw new Error('MONGODB_URI and MONGODB_DB must both be configured.')
  }

  return (await getClientPromise(uri)).db(databaseName)
}
