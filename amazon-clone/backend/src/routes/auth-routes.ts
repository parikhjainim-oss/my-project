import { Router } from 'express'
import { login, logout, me, register } from '../controllers/auth-controller.js'
import { loginLimiter, registerLimiter } from '../middleware/rate-limit.js'
import { requireSameOrigin } from '../middleware/same-origin.js'

export const authRoutes = Router()
authRoutes.post('/register', requireSameOrigin, registerLimiter, register)
authRoutes.post('/login', requireSameOrigin, loginLimiter, login)
authRoutes.post('/logout', requireSameOrigin, logout)
authRoutes.get('/me', me)
