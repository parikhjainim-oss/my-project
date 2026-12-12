import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/lib/catalog'
import { deliveryDate } from '@/lib/format'
import { Rating } from './rating'
import { Price } from './price'
import { WishlistButton } from './wishlist-button'
import { AddToCartButton } from './add-to-cart-button'

export function ProductCard({ product, showAdd = true }: { product: Product; showAdd?: boolean }) {
  const outOfStock = product.stock === 0
  return (
    <article className="group relative flex h-full flex-col rounded-[4px] border border-border bg-card transition-shadow hover:shadow-md">
      <div className="absolute right-2 top-2 z-10">
        <WishlistButton productId={product.id} />
      </div>
      {product.tags.includes('bestseller') ? (
        <span className="absolute left-0 top-2.5 z-10 rounded-r-xs bg-[#e47911] px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
          Best seller
        </span>
      ) : product.isChoice ? (
        <span className="absolute left-0 top-2.5 z-10 rounded-r-xs bg-nav-2 px-2 py-0.5 text-[11px] font-bold text-white shadow-xs">
          {"Kartly's "}
          <span className="text-[#ff9900]">Choice</span>
        </span>
      ) : null}

      <Link
        href={`/dp/${product.slug}`}
        className="relative block aspect-square overflow-hidden rounded-t-[4px] bg-[#f7f7f7]"
      >
        <Image
          src={product.images[0] || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 16vw, (min-width: 768px) 25vw, 50vw"
          className="object-contain p-4 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <Link
          href={`/dp/${product.slug}`}
          className="line-clamp-2 min-h-[2.5rem] text-[14px] font-medium leading-snug text-foreground hover:text-link-hover"
        >
          {product.name}
        </Link>

        <Rating value={product.rating} count={product.reviewCount} />

        <div className="mt-0.5">
          <Price price={product.price} mrp={product.mrp} />
        </div>

        {product.offerLabel && (
          <p className="w-fit rounded-xs bg-[#e7f4e4] px-1.5 py-0.5 text-[11px] font-medium text-[#007600]">
            {product.offerLabel}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          {outOfStock ? (
            <span className="font-medium text-deal">Currently unavailable</span>
          ) : (
            <>
              FREE delivery <span className="font-bold text-foreground">{deliveryDate(2)}</span>
            </>
          )}
        </p>

        {showAdd && (
          <div className="mt-auto pt-2">
            {outOfStock ? (
              <Link
                href={`/s?category=${product.category}`}
                className="flex h-8 w-full items-center justify-center rounded-full border border-border bg-secondary text-xs font-medium text-foreground hover:bg-muted"
              >
                See similar items
              </Link>
            ) : (
              <AddToCartButton productId={product.id} size="sm" />
            )}
          </div>
        )}
      </div>
    </article>
  )
}
