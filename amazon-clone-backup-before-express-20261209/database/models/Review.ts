import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const ReviewSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  rating: { type: Number, required: true, min: 1, max: 5, validate: Number.isInteger },
  title: { type: String, required: true, trim: true, minlength: 3, maxlength: 100 },
  comment: { type: String, required: true, trim: true, minlength: 8, maxlength: 2000 },
  verifiedPurchase: { type: Boolean, default: false },
  moderationStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
}, { timestamps: true, versionKey: false })

ReviewSchema.index({ user: 1, product: 1 }, { unique: true })
ReviewSchema.index({ product: 1, moderationStatus: 1, createdAt: -1 })

export type ReviewRecord = InferSchemaType<typeof ReviewSchema>
export const ReviewModel = (mongoose.models.Review as mongoose.Model<ReviewRecord> | undefined)
  ?? mongoose.model<ReviewRecord>('Review', ReviewSchema)
