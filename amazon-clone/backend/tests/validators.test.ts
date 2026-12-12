import assert from 'node:assert/strict'
import test from 'node:test'
import { loginSchema, registerSchema } from '@kartly/shared/validators/auth'
import { productQuerySchema } from '@kartly/shared/validators/products'
import { addressSchema } from '@kartly/shared/validators/customer'
import { sellerApplicationSchema } from '@kartly/shared/validators/seller'

test('registration rejects short passwords and accepts a customer account', () => {
  assert.equal(registerSchema.safeParse({ name: 'Aarav Sharma', email: 'aarav@example.in', password: 'short' }).success, false)
  assert.equal(registerSchema.safeParse({ name: 'Aarav Sharma', email: 'aarav@example.in', password: 'a-long-enough-password' }).success, true)
})

test('login requires a password and identifier', () => {
  assert.equal(loginSchema.safeParse({ email: 'person@example.in', password: '' }).success, false)
})

test('product query bounds pagination and supports repeated brand filters', () => {
  const parsed = productQuerySchema.safeParse({ page: '2', limit: '12', brand: ['Nova', 'Pixelon'], sort: 'rating' })
  assert.equal(parsed.success, true)
  assert.equal(productQuerySchema.safeParse({ page: '0', limit: '500' }).success, false)
})

test('seller applications require contact details and a useful store description', () => {
  assert.equal(sellerApplicationSchema.safeParse({ storeName: 'North Star', businessEmail: 'shop@example.in', phone: '9876543210', description: 'We sell handmade home and kitchen goods.' }).success, true)
  assert.equal(sellerApplicationSchema.safeParse({ storeName: 'X', businessEmail: 'bad', phone: '123', description: 'short' }).success, false)
})

test('saved addresses validate Indian pincodes', () => {
  const address = { name: 'Test User', phone: '9876543210', pincode: '560001', line1: '10 Market Road', line2: '', city: 'Bengaluru', state: 'Karnataka' }
  assert.equal(addressSchema.safeParse(address).success, true)
  assert.equal(addressSchema.safeParse({ ...address, pincode: '012345' }).success, false)
})
