import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const AddressSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, trim: true, maxlength: 16, default: '' },
  pincode: { type: String, required: true, match: /^[1-9]\d{5}$/ },
  line1: { type: String, required: true, trim: true, maxlength: 160 },
  line2: { type: String, trim: true, maxlength: 160, default: '' },
  city: { type: String, required: true, trim: true, maxlength: 80 },
  state: { type: String, required: true, trim: true, maxlength: 80 },
  isDefault: { type: Boolean, default: false },
}, { timestamps: true })

const UserSchema = new Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 16, default: undefined },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['customer', 'seller', 'admin'], default: 'customer', required: true },
  profileImage: { type: String, default: '' },
  addresses: { type: [AddressSchema], default: [] },
  accountStatus: { type: String, enum: ['active', 'suspended'], default: 'active', required: true },
  emailVerified: { type: Boolean, default: false },
}, { timestamps: true, versionKey: false })

UserSchema.index({ email: 1 }, { unique: true })
UserSchema.index({ phone: 1 }, { unique: true, sparse: true })

export type UserRecord = InferSchemaType<typeof UserSchema>
export const UserModel = (mongoose.models.User as mongoose.Model<UserRecord> | undefined)
  ?? mongoose.model<UserRecord>('User', UserSchema)
