import { loadEnvFile } from 'node:process'
import mongoose from 'mongoose'
import { categories, products } from '../../frontend/lib/catalog.ts'
import { connectDatabase } from '../connection.ts'
import { CategoryModel } from '../models/Category.ts'
import { ProductModel } from '../models/Product.ts'

try { loadEnvFile('../frontend/.env.local') } catch { /* Environment variables may already be set in the shell. */ }

async function seed() {
  await connectDatabase()
  for (const category of categories) {
    await CategoryModel.updateOne({ slug: category.slug }, { $set: { name: category.name, image: category.image, description: category.description, isActive: true } }, { upsert: true })
  }
  for (const product of products) {
    await ProductModel.updateOne({ slug: product.slug }, { $set: {
      name: product.name, brand: product.brand, category: product.category, description: product.description,
      images: product.images, price: product.price, mrp: product.mrp, rating: product.rating,
      discount: product.mrp > 0 ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0,
      reviewCount: product.reviewCount, stock: product.stock, highlights: product.highlights,
      specs: product.specs, variants: product.variants, tags: product.tags, featured: Boolean(product.isChoice),
      isActive: true, addedAt: new Date(product.addedAt),
    } }, { upsert: true })
  }
  console.log(`Seeded ${categories.length} categories and ${products.length} demo products.`)
}

seed().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Seeding failed.')
  process.exitCode = 1
}).finally(async () => { await mongoose.disconnect() })
