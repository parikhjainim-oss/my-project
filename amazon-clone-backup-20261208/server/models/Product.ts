import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const VariantSchema = new Schema({
  label: { type: String, required: true, trim: true, maxlength: 50 },
  options: { type: [String], default: [] },
}, { _id: false })

const ProductSchema = new Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 240 },
  slug: { type: String, required: true, trim: true, lowercase: true },
  description: { type: String, required: true, trim: true, maxlength: 10000 },
  brand: { type: String, required: true, trim: true, maxlength: 80 },
  category: { type: String, required: true, trim: true, lowercase: true, maxlength: 60 },
  subcategory: { type: String, trim: true, lowercase: true, maxlength: 60, default: '' },
  images: { type: [{ type: String, trim: true, maxlength: 500 }], validate: [(value: string[]) => value.length > 0, 'Add at least one product image.'] },
  price: { type: Number, required: true, min: 0, max: 100000000 },
  mrp: { type: Number, required: true, min: 0, max: 100000000 },
  discount: { type: Number, min: 0, max: 100, default: 0 },
  stock: { type: Number, required: true, min: 0, max: 10000000, validate: Number.isInteger },
  sku: { type: String, trim: true, uppercase: true, maxlength: 80, sparse: true },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  reviewCount: { type: Number, min: 0, default: 0 },
  imagesAlt: { type: String, trim: true, maxlength: 240, default: '' },
  highlights: { type: [{ type: String, trim: true, maxlength: 400 }], default: [] },
  specs: { type: Schema.Types.Mixed, default: {} },
  variants: { type: VariantSchema, default: undefined },
  tags: { type: [{ type: String, enum: ['bestseller', 'deal', 'trending', 'new'] }], default: [] },
  seller: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  featured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  addedAt: { type: Date, default: Date.now },
}, { timestamps: true, versionKey: false })

ProductSchema.index({ slug: 1 }, { unique: true })
ProductSchema.index({ category: 1, isActive: 1, price: 1 })
ProductSchema.index({ brand: 1, isActive: 1 })
ProductSchema.index({ tags: 1, isActive: 1 })
ProductSchema.index({ featured: 1, isActive: 1 })
ProductSchema.index({ name: 'text', brand: 'text', description: 'text' })

export type ProductRecord = InferSchemaType<typeof ProductSchema>
export const ProductModel = (mongoose.models.Product as mongoose.Model<ProductRecord> | undefined)
  ?? mongoose.model<ProductRecord>('Product', ProductSchema)
