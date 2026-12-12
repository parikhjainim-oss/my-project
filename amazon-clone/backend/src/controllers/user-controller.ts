import mongoose from 'mongoose'
import type { RequestHandler } from 'express'
import { UserModel } from '@kartly/database/models/User'
import { addressSchema } from '../validators/index.js'
import { failure, success } from '../utils/api-response.js'

export const getMyProfile: RequestHandler = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.currentUser!.id).select('name email phone role profileImage addresses createdAt').lean()
    if (!user) return failure(res, 'Account not found.', 404)
    return success(res, {
      user: {
        id: String(user._id), name: user.name, email: user.email, phone: user.phone ?? '',
        role: user.role, profileImage: user.profileImage,
        addresses: user.addresses.map((address) => ({
          id: String(address._id), name: address.name, phone: address.phone, pincode: address.pincode,
          line1: address.line1, line2: address.line2, city: address.city, state: address.state,
        })),
        createdAt: user.createdAt,
      },
    })
  } catch (error) { next(error) }
}

export const addMyAddress: RequestHandler = async (req, res, next) => {
  const parsed = addressSchema.safeParse(req.body)
  if (!parsed.success) return failure(res, 'Check the address fields and try again.', 400, parsed.error.flatten().fieldErrors)
  try {
    const user = await UserModel.findByIdAndUpdate(req.currentUser!.id, { $push: { addresses: parsed.data } }, { new: true, runValidators: true }).select('addresses')
    if (!user) return failure(res, 'Account not found.', 404)
    const address = user.addresses[user.addresses.length - 1]
    return success(res, { address: {
      id: String(address._id), name: address.name, phone: address.phone, pincode: address.pincode,
      line1: address.line1, line2: address.line2, city: address.city, state: address.state,
    } }, 201)
  } catch (error) { next(error) }
}

export const removeMyAddress: RequestHandler = async (req, res, next) => {
  const addressId = req.params.addressId
  if (typeof addressId !== 'string' || !mongoose.isValidObjectId(addressId)) return failure(res, 'Invalid address id.', 400)
  try {
    const user = await UserModel.findByIdAndUpdate(req.currentUser!.id, { $pull: { addresses: { _id: addressId } } }, { new: true }).select('addresses')
    if (!user) return failure(res, 'Account not found.', 404)
    return success(res, { addresses: user.addresses.map((address) => ({
      id: String(address._id), name: address.name, phone: address.phone, pincode: address.pincode,
      line1: address.line1, line2: address.line2, city: address.city, state: address.state,
    })) })
  } catch (error) { next(error) }
}
