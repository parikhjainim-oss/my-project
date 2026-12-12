import { Router } from 'express'
import { addMyAddress, getMyProfile, removeMyAddress } from '../controllers/user-controller.js'
import { requireAuthentication } from '../middleware/authentication.js'
import { requireSameOrigin } from '../middleware/same-origin.js'

export const userRoutes = Router()
userRoutes.use('/me', requireAuthentication)
userRoutes.get('/me', getMyProfile)
userRoutes.post('/me/addresses', requireSameOrigin, addMyAddress)
userRoutes.delete('/me/addresses/:addressId', requireSameOrigin, removeMyAddress)
