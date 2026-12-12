import mongoose from 'mongoose'

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super('Database is not configured.')
    this.name = 'DatabaseNotConfiguredError'
  }
}

export class DatabaseUnavailableError extends Error {
  constructor() {
    super('Database is unavailable.')
    this.name = 'DatabaseUnavailableError'
  }
}

type MongooseCache = {
  connection: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

declare global {
  // Reuse the connection during backend development hot reloads.
  var kartlyMongoose: MongooseCache | undefined
}

const cache: MongooseCache = globalThis.kartlyMongoose ?? {
  connection: null,
  promise: null,
}

if (process.env.NODE_ENV !== 'production') globalThis.kartlyMongoose = cache

export function isDatabaseConfigured() {
  return Boolean(process.env.MONGODB_URI?.trim())
}

export function databaseState() {
  return mongoose.connection.readyState
}

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim()
  if (!uri) throw new DatabaseNotConfiguredError()

  if (mongoose.connection.readyState === 1) return mongoose

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    }).then(() => mongoose).catch(() => {
      cache.promise = null
      throw new DatabaseUnavailableError()
    })
  }

  try {
    cache.connection = await cache.promise
    return cache.connection
  } catch {
    cache.promise = null
    throw new DatabaseUnavailableError()
  }
}
