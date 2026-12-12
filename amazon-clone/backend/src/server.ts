import { resolve } from 'node:path'
import { loadEnvFile } from 'node:process'

try { loadEnvFile(resolve(process.cwd(), '../frontend/.env.local')) } catch { /* Environment may be supplied by the host. */ }

const { app } = await import('./app.js')
const { env } = await import('./config/env.js')
const server = app.listen(env.PORT, () => console.info(`Kartly API listening on http://localhost:${env.PORT}`))

function shutdown(signal: string) {
  console.info(`${signal}: closing API server`)
  server.close(() => process.exit(0))
  setTimeout(() => process.exit(1), 10_000).unref()
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
