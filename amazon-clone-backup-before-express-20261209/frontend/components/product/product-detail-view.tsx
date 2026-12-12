'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { BadgePercent, CheckCircle2, Lock, MapPin, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { toast } from 'sonner'
import type { Product, Review } from '@/lib/catalog'
import { discountPercent, getCategory } from '@/lib/catalog'
import { cityForPincode, deliveryDate, formatCount, formatINR } from '@/lib/format'
import { useHydrated, useShop } from '@/store/shop'
import { Rating, Stars } from './rating'
import { Price } from './price'
import { AddToCartButton, BuyNowButton } from './add-to-cart-button'
import { WishlistButton } from './wishlist-button'
import { ProductRail } from './product-rail'
import { RecentlyViewed } from '@/components/home/recently-viewed'

export function ProductDetailView({ product, related }: { product: Product; related: Product[] }) {
  const hydrated = useHydrated()
  const pincode = useShop((s) => s.pincode)
  const user = useShop((s) => s.user)
  const addRecentlyViewed = useShop((s) => s.addRecentlyViewed)
  const customReviews = useShop((s) => s.customReviews[product.id])
  const addReview = useShop((s) => s.addReview)

  const [activeImage, setActiveImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.options[0] ?? undefined)
  const [qty, setQty] = useState(1)

  const [reviewRating, setReviewRating] = useState(5)
  const [reviewTitle, setReviewTitle] = useState('')
  const [reviewBody, setReviewBody] = useState('')

  useEffect(() => {
    addRecentlyViewed(product.id)
  }, [product.id, addRecentlyViewed])

  const cat = getCategory(product.category)
  const off = discountPercent(product)
  const shownPin = hydrated ? pincode : '560001'
  const city = cityForPincode(shownPin)
  const allReviews: Review[] = [...(hydrated && customReviews ? customReviews : []), ...product.reviews]

  function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!reviewTitle.trim() || !reviewBody.trim()) {
      toast.error('Please enter both a review headline and comments')
      return
    }
    addReview(product.id, {
      author: user?.name ?? 'Verified Shopper',
      rating: reviewRating,
      title: reviewTitle.trim(),
      body: reviewBody.trim(),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
      verified: true,
    })
    setReviewTitle('')
    setReviewBody('')
    setReviewRating(5)
    toast.success('Thank you! Your review has been posted.')
  }

  return (
    <main className="bg-card">
      <div className="mx-auto max-w-[1500px] px-3 py-4 md:px-5">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-link-hover hover:underline">
            Home
          </Link>
          <span aria-hidden>›</span>
          {cat && (
            <>
              <Link href={`/s?category=${cat.slug}`} className="hover:text-link-hover hover:underline">
                {cat.name}
              </Link>
              <span aria-hidden>›</span>
            </>
          )}
          <Link href={`/s?brand=${encodeURIComponent(product.brand)}`} className="hover:text-link-hover hover:underline">
            {product.brand}
          </Link>
          <span aria-hidden>›</span>
          <span className="line-clamp-1 text-foreground">{product.name.split(/[|(]/)[0].trim()}</span>
        </nav>

        {/* Main 3-column Product Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 flex flex-col-reverse gap-3 sm:flex-row">
              {product.images.length > 1 && (
                <div className="flex gap-2 sm:flex-col">
                  {product.images.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`relative size-14 shrink-0 overflow-hidden rounded-md border bg-[#f7f7f7] p-1 ${
                        i === activeImage ? 'border-link ring-2 ring-link/40' : 'border-border hover:border-foreground'
                      }`}
                      aria-label={`View image ${i + 1}`}
                    >
                      <Image src={img} alt="" fill className="object-contain p-1 mix-blend-multiply" sizes="56px" />
                    </button>
                  ))}
                </div>
              )}

              <div className="relative aspect-square flex-1 overflow-hidden rounded-md border border-border bg-[#f7f7f7]">
                <Image
                  src={product.images[activeImage] || product.images[0] || '/placeholder.svg'}
                  alt={product.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 95vw"
                  className="object-contain p-6 mix-blend-multiply"
                />
                <div className="absolute right-3 top-3">
                  <WishlistButton productId={product.id} />
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <div>
              <Link
                href={`/s?brand=${encodeURIComponent(product.brand)}`}
                className="text-sm font-medium text-link hover:text-link-hover hover:underline"
              >
                Visit the {product.brand} Store
              </Link>
              <h1 className="mt-1 text-xl font-medium leading-snug text-foreground md:text-2xl">{product.name}</h1>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href="#reviews" className="hover:underline">
                  <Rating value={product.rating} count={product.reviewCount} />
                </a>
                {product.isChoice && (
                  <span className="rounded-xs bg-nav-2 px-2 py-0.5 text-xs font-bold text-white">
                    {"Kartly's "}
                    <span className="text-[#ff9900]">Choice</span>
                  </span>
                )}
                {product.tags.includes('bestseller') && (
                  <span className="rounded-xs bg-[#e47911] px-2 py-0.5 text-xs font-bold text-white">
                    #1 Best Seller
                  </span>
                )}
              </div>
            </div>

            <hr className="border-border" />

            <div>
              {product.tags.includes('deal') && (
                <span className="mb-1.5 inline-block rounded-[2px] bg-deal px-2 py-0.5 text-xs font-bold text-white">
                  Limited time deal
                </span>
              )}
              <Price price={product.price} mrp={product.mrp} size="lg" />
              <p className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</p>
              {product.price >= 3000 && (
                <p className="mt-0.5 text-xs text-foreground">
                  <strong>EMI</strong> starts at ₹{Math.round(product.price / 12).toLocaleString('en-IN')}. No Cost EMI available
                </p>
              )}
            </div>

            {/* Offers Strip */}
            <div className="rounded-md border border-border bg-secondary/40 p-3">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-foreground">
                <BadgePercent className="size-4 text-[#e47911]" aria-hidden />
                Offers
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-sm border border-border bg-card p-2 text-xs">
                  <p className="font-bold">Bank Offer</p>
                  <p className="text-muted-foreground">10% Instant Discount up to ₹1,500 on SBI & HDFC Cards</p>
                </div>
                <div className="rounded-sm border border-border bg-card p-2 text-xs">
                  <p className="font-bold">Partner Offer</p>
                  <p className="text-muted-foreground">{product.offerLabel ?? 'Get GST invoice & save up to 28% on business purchases'}</p>
                </div>
              </div>
            </div>

            {/* Service Icons */}
            <div className="grid grid-cols-4 gap-2 border-y border-border py-3 text-center text-[11px] text-link">
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="size-5 text-muted-foreground" aria-hidden />
                <span>7 days Replacement</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Truck className="size-5 text-muted-foreground" aria-hidden />
                <span>Free Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="size-5 text-muted-foreground" aria-hidden />
                <span>Warranty Policy</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <CheckCircle2 className="size-5 text-muted-foreground" aria-hidden />
                <span>Pay on Delivery</span>
              </div>
            </div>

            {/* Variant Selector */}
            {product.variants && (
              <div>
                <p className="mb-1.5 text-sm">
                  <span className="text-muted-foreground">{product.variants.label}: </span>
                  <strong className="text-foreground">{selectedVariant}</strong>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedVariant(opt)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selectedVariant === opt
                          ? 'border-link-hover bg-accent font-bold text-foreground ring-1 ring-link-hover'
                          : 'border-border bg-card hover:bg-secondary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            <div>
              <h2 className="mb-1.5 text-sm font-bold text-foreground">About this item</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground">
                {product.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            {/* Specs */}
            <div className="mt-2">
              <h2 className="mb-2 text-sm font-bold text-foreground">Technical Details</h2>
              <dl className="divide-y divide-border rounded-md border border-border text-xs">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-5 gap-2 px-3 py-2">
                    <dt className="col-span-2 font-semibold text-muted-foreground">{k}</dt>
                    <dd className="col-span-3 text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Buy Box */}
          <div className="lg:col-span-3">
            <div className="sticky top-28 rounded-lg border border-border bg-card p-4 shadow-xs">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">{formatINR(product.price)}</span>
                {off > 0 && <span className="text-xs font-medium text-deal">({off}% off)</span>}
              </div>

              <p className="mt-2 text-sm text-foreground">
                <span className="text-link">FREE delivery</span>{' '}
                <strong>{deliveryDate(2)}</strong>
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Or fastest delivery <strong>Tomorrow</strong>. Order within 4 hrs.
              </p>

              <p className="mt-3 flex items-center gap-1.5 text-xs text-link">
                <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                Delivering to {city} {shownPin}
              </p>

              <p className={`mt-3 text-base font-medium ${product.stock > 0 ? 'text-success' : 'text-deal'}`}>
                {product.stock > 0 ? 'In stock' : 'Currently unavailable'}
              </p>

              <div className="mt-3 flex flex-col gap-2.5">
                {product.stock > 0 && (
                  <>
                    <label className="flex items-center justify-between rounded-md border border-border bg-secondary px-3 py-1.5 text-xs">
                      <span className="font-medium">Quantity:</span>
                      <select
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                        className="bg-transparent font-bold outline-none"
                      >
                        {Array.from({ length: Math.min(10, product.stock) }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </label>
                    <AddToCartButton productId={product.id} qty={qty} variant={selectedVariant} />
                    <BuyNowButton productId={product.id} qty={qty} variant={selectedVariant} />
                  </>
                )}

                <WishlistButton productId={product.id} withLabel />
              </div>

              <div className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Ships from</span>
                  <span className="font-medium text-foreground">Kartly</span>
                </div>
                <div className="flex justify-between">
                  <span>Sold by</span>
                  <span className="font-medium text-link">{product.brand} Retail India</span>
                </div>
                <div className="flex items-center gap-1.5 pt-1 text-link">
                  <Lock className="size-3.5 text-muted-foreground" aria-hidden />
                  <span>Secure transaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <section className="mt-10 border-t border-border pt-6">
          <h2 className="mb-2 text-lg font-bold text-foreground">Product description</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        </section>

        {/* Related Products */}
        <div className="mt-8 border-t border-border pt-6">
          <ProductRail title="Products related to this item" products={related} linkLabel="See more" />
        </div>

        {/* Customer Reviews */}
        <section id="reviews" className="mt-8 grid grid-cols-1 gap-8 border-t border-border pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-lg font-bold text-foreground">Customer reviews</h2>
            <div className="mt-2 flex items-center gap-2">
              <Stars value={product.rating} size="md" />
              <span className="text-base font-bold">{product.rating.toFixed(1)} out of 5</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{formatCount(product.reviewCount)} global ratings</p>

            {/* Rating breakdown bars */}
            <div className="mt-4 flex flex-col gap-2 text-xs">
              {[
                [5, 64],
                [4, 21],
                [3, 9],
                [2, 3],
                [1, 3],
              ].map(([star, pct]) => (
                <div key={star} className="flex items-center gap-2">
                  <span className="w-12 text-link">{star} star</span>
                  <div className="h-4 flex-1 overflow-hidden rounded-xs border border-border bg-secondary">
                    <div className="h-full bg-[#ffa41c]" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-9 text-right text-link">{pct}%</span>
                </div>
              ))}
            </div>

            {/* Write a review */}
            <form onSubmit={handleReviewSubmit} className="mt-6 rounded-md border border-border bg-secondary/40 p-4">
              <h3 className="text-sm font-bold text-foreground">Review this product</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">Share your thoughts with other customers</p>
              <div className="mt-3 flex flex-col gap-2.5 text-xs">
                <label className="flex flex-col gap-1 font-semibold">
                  Rating
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="h-8 rounded-sm border border-input bg-card px-2 outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Star{r > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1 font-semibold">
                  Headline
                  <input
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="What's most important to know?"
                    className="h-8 rounded-sm border border-input bg-card px-2.5 font-normal outline-none focus:border-link"
                  />
                </label>
                <label className="flex flex-col gap-1 font-semibold">
                  Written review
                  <textarea
                    rows={3}
                    value={reviewBody}
                    onChange={(e) => setReviewBody(e.target.value)}
                    placeholder="What did you like or dislike?"
                    className="rounded-sm border border-input bg-card p-2.5 font-normal outline-none focus:border-link"
                  />
                </label>
                <button
                  type="submit"
                  className="h-8 rounded-full border border-border bg-card font-medium hover:bg-muted"
                >
                  Submit review
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-8">
            <h3 className="mb-4 text-base font-bold text-foreground">Top reviews from India</h3>
            <ul className="flex flex-col gap-5">
              {allReviews.map((r, idx) => (
                <li key={`${r.author}-${idx}`} className="border-b border-border pb-4 last:border-b-0">
                  <p className="text-sm font-medium text-foreground">{r.author}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Stars value={r.rating} />
                    <span className="text-sm font-bold text-foreground">{r.title}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Reviewed in India on {r.date}
                    {r.verified !== false && (
                      <span className="ml-2 font-semibold text-[#c45500]">Verified Purchase</span>
                    )}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recently Viewed */}
        <div className="mt-8 border-t border-border pt-6">
          <RecentlyViewed excludeId={product.id} />
        </div>
      </div>
    </main>
  )
}
