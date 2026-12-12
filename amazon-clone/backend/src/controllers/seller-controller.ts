import type { RequestHandler } from 'express'
import { SellerModel } from '@kartly/database/models/Seller'
import { sellerApplicationSchema } from '../validators/index.js'
import { failure, success } from '../utils/api-response.js'

export const applyAsSeller: RequestHandler = async (req, res, next) => {
  const parsed = sellerApplicationSchema.safeParse(req.body)
  if (!parsed.success) return failure(res, 'Check the seller application fields and try again.', 400, parsed.error.flatten().fieldErrors)
  try {
    const existing = await SellerModel.findOne({ user: req.currentUser!.id }).select('_id').lean()
    if (existing) return failure(res, 'A seller application already exists for this account.', 409)
    const seller = await SellerModel.create({
      user: req.currentUser!.id,
      storeName: parsed.data.storeName,
      description: parsed.data.description,
      businessEmail: parsed.data.businessEmail,
      contactInformation: { phone: parsed.data.phone },
      verificationStatus: 'pending',
    })
    return success(res, { seller: {
      id: String(seller._id), storeName: seller.storeName, description: seller.description,
      businessEmail: seller.businessEmail, phone: seller.contactInformation?.phone ?? '',
      verificationStatus: seller.verificationStatus, createdAt: seller.createdAt,
    } }, 201)
  } catch (error) { next(error) }
}

export const getMySellerApplication: RequestHandler = async (req, res, next) => {
  try {
    const seller = await SellerModel.findOne({ user: req.currentUser!.id }).lean()
    if (!seller) return success(res, { seller: null })
    return success(res, { seller: {
      id: String(seller._id), storeName: seller.storeName, description: seller.description,
      businessEmail: seller.businessEmail, phone: seller.contactInformation?.phone ?? '',
      verificationStatus: seller.verificationStatus, accountStatus: seller.accountStatus,
      createdAt: seller.createdAt,
    } })
  } catch (error) { next(error) }
}
