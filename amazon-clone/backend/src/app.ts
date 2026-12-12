import cors from 'cors'
import cookieParser from 'cookie-parser'
import express from 'express'
import helmet from 'helmet'
import { env } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/error-handler.js'
import { authRoutes } from './routes/auth-routes.js'
import { healthRoutes } from './routes/health-routes.js'
import { productRoutes } from './routes/product-routes.js'
import { sellerRoutes } from './routes/seller-routes.js'
import { userRoutes } from './routes/user-routes.js'

export const app = express()

if (env.TRUST_PROXY !== undefined) app.set('trust proxy', env.TRUST_PROXY)
app.disable('x-powered-by')
app.use(helmet({ strictTransportSecurity: env.NODE_ENV === 'production' ? undefined : false }))
app.use(cors({ origin: env.CLIENT_URL, credentials: true, maxAge: 600 }))
app.use(express.json({ limit: '1mb', strict: true }))
app.use(cookieParser())
app.use((req, res, next) => {
  const started = Date.now()
  const requestPath = req.originalUrl.split('?')[0]
  res.on('finish', () => console.info(`${req.method} ${requestPath} ${res.statusCode} ${Date.now() - started}ms`))
  next()
})

app.get('/', (_req, res) => res.json({ name: 'Kartly API', status: 'ok', docs: '/api/health' }))
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/sellers', sellerRoutes)
app.use('/api', productRoutes)
app.use(notFoundHandler)
app.use(errorHandler)
