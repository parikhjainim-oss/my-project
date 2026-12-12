import type { RequestHandler } from 'express'
import { connectDatabase, databaseState, isDatabaseConfigured } from '../config/database.js'

export const health: RequestHandler = async (_req, res, next) => {
  try {
    await connectDatabase()
    return res.json({ status: 'ok', databaseConfigured: isDatabaseConfigured(), databaseState: databaseState() })
  } catch (error) { next(error) }
}
