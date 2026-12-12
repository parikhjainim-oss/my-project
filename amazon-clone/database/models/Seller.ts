import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const SellerSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  storeName: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  description: { type: String, required: true, trim: true, minlength: 20, maxlength: 2000 },
  businessEmail: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  contactInformation: {
    phone: { type: String, required: true, match: /^[6-9]\d{9}$/ },
  },
  verificationStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending', required: true },
  accountStatus: { type: String, enum: ['active', 'suspended'], default: 'active', required: true },
}, { timestamps: true, versionKey: false })

SellerSchema.index({ verificationStatus: 1, accountStatus: 1 })

export type SellerRecord = InferSchemaType<typeof SellerSchema>
export const SellerModel = (mongoose.models.Seller as mongoose.Model<SellerRecord> | undefined)
  ?? mongoose.model<SellerRecord>('Seller', SellerSchema)
