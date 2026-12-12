import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const CategorySchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  slug: { type: String, required: true, trim: true, lowercase: true },
  description: { type: String, trim: true, maxlength: 500, default: '' },
  image: { type: String, trim: true, default: '' },
  parentCategory: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
  isActive: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false })

CategorySchema.index({ slug: 1 }, { unique: true })
CategorySchema.index({ parentCategory: 1, isActive: 1 })

export type CategoryRecord = InferSchemaType<typeof CategorySchema>
export const CategoryModel = (mongoose.models.Category as mongoose.Model<CategoryRecord> | undefined)
  ?? mongoose.model<CategoryRecord>('Category', CategorySchema)
