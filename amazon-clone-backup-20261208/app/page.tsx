import Image from 'next/image'
import Link from 'next/link'
import { HeroCarousel } from '@/components/home/hero-carousel'
import { QuadCard, SinglePromoCard } from '@/components/home/quad-card'
import { RecentlyViewed } from '@/components/home/recently-viewed'
import { ProductRail } from '@/components/product/product-rail'
import { ProductCard } from '@/components/product/product-card'
import { getByCategory, getByTag, products } from '@/lib/catalog'

const pick = (slugs: string[]) =>
  slugs.map((s) => products.find((p) => p.slug.startsWith(s))!).filter(Boolean)

const toQuad = (items: typeof products, labels: string[], badges?: (string | undefined)[]) =>
  items.map((p, i) => ({
    label: labels[i],
    image: p.images[0],
    href: `/dp/${p.slug}`,
    badge: badges?.[i],
  }))

export default function HomePage() {
  const deals = getByTag('deal')
  const bestsellers = getByTag('bestseller')
  const mobiles = getByCategory('mobiles')
  const electronics = getByCategory('electronics')
  const fashion = getByCategory('fashion')
  const homeKitchen = getByCategory('home-kitchen')
  const beauty = getByCategory('beauty')
  const recommended = products.filter((p) => p.rating >= 4.3).slice(0, 6)

  return (
    <main className="mx-auto w-full max-w-[1500px] overflow-x-clip pb-6">
      <HeroCarousel />

      <div className="relative z-10 -mt-10 flex min-w-0 flex-col gap-5 px-3 sm:-mt-16 md:px-5 lg:-mt-28">
        {/* Row 1: Primary 4-column category mosaic */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <QuadCard
            title="Revamp your home in style"
            href="/s?category=home-kitchen"
            linkLabel="Explore all"
            items={toQuad(pick(['crispair', 'kitchenpro', 'steelchef', 'visio']), [
              'Air fryers',
              'Mixer grinders',
              'Cookware',
              'Smart TVs',
            ])}
          />
          <QuadCard
            title="Up to 60% off | Audio & wearables"
            href="/s?category=electronics&discount=40"
            linkLabel="See all deals"
            items={toQuad(pick(['soundwave', 'basspods', 'pulse', 'zentro']), [
              'Headphones',
              'Earbuds',
              'Smartwatches',
              'Laptops',
            ])}
          />
          <QuadCard
            title="Starting ₹549 | Fashion picks"
            href="/s?category=fashion"
            linkLabel="See all offers"
            items={toQuad(pick(['ethnic-weave', 'silk-route', 'urban-threads', 'stride']), [
              'Kurtas & sets',
              'Banarasi sarees',
              'Men’s polos',
              'Running shoes',
            ])}
          />
          <QuadCard
            title="Latest smartphones & daily deals"
            href="/s?category=mobiles"
            linkLabel="Explore mobiles"
            items={toQuad(
              pick(['nova-x5', 'pixelon-9', 'glow-lab-vitamin', 'the-monsoon']),
              ['Nova X5 5G', 'Pixelon 9 Pro', 'Vitamin C Serum', 'New books'],
              ['24% off', 'New', 'Under ₹499', '₹299'],
            )}
          />
        </div>

        {/* Today's Deals Carousel */}
        <ProductRail
          title="Today's Deals"
          products={deals}
          href="/s?tag=deal&discount=25"
          linkLabel="See all deals"
          variant="deal"
        />

        {/* Best Sellers Grid (6 balanced columns on xl, 3 on sm/md/lg) */}
        <section className="rounded-[4px] bg-card p-4 shadow-xs md:p-5" aria-label="Best sellers">
          <div className="mb-3 flex flex-wrap items-baseline gap-4">
            <h2 className="text-[19px] font-bold text-foreground md:text-[21px]">Best Sellers across Kartly</h2>
            <Link href="/s?tag=bestseller" className="text-[13.5px] font-medium text-link hover:text-link-hover hover:underline">
              Explore best sellers
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 xl:grid-cols-6">
            {bestsellers.slice(0, 6).map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>

        {/* Row 2: Second 4-column category & lifestyle showcase */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <QuadCard
            title="Deals on 5G smartphones"
            href="/s?category=mobiles"
            linkLabel="See all mobiles"
            items={toQuad(
              pick(['nova-x5', 'nova-lite', 'pixelon-8a', 'pixelon-9']),
              ['Nova X5 5G', 'Nova Lite 5G', 'Pixelon 8a', 'Pixelon 9 Pro'],
              ['₹18,999', '₹12,999', '₹34,999', 'Flagship'],
            )}
          />
          <QuadCard
            title="Beauty & skincare essentials"
            href="/s?category=beauty"
            linkLabel="Shop Beauty"
            items={toQuad(
              pick(['glow-lab-vitamin', 'velvet-matte', 'glow-lab-niacinamide', 'velvet-satin']),
              ['Vitamin C Serum', 'Matte Lipsticks', 'Niacinamide Serum', 'Satin Lip Crayons'],
              ['₹449', '50% off', '₹399', '₹349'],
            )}
          />
          <SinglePromoCard
            title="Up to 50% off | Kitchen appliances"
            image="/products/airfryer.png"
            caption="CrispAir 4.2L Digital Air Fryer — Uses 90% Less Oil"
            href="/s?category=home-kitchen&tag=deal"
            linkLabel="Shop Home & Kitchen"
            badge="Min. 40% off"
          />
          <QuadCard
            title="Bestselling books & backpacks"
            href="/s?category=books"
            linkLabel="Explore books"
            items={toQuad(
              pick(['the-monsoon', 'compound-habits', 'designing-scalable', 'trailmate']),
              ['The Monsoon Ledger', 'Compound Habits', 'System Design', '30L Backpacks'],
            )}
          />
        </div>

        {/* Promotional Advertisement Banner */}
        <section
          aria-label="Festive bank and Prime offer"
          className="relative overflow-hidden rounded-[4px] bg-gradient-to-r from-nav via-nav-2 to-[#1f3a52] px-5 py-6 text-white shadow-xs md:px-8"
        >
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-xs bg-[#ff9900] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nav">
                Kartly Pay & Bank Offer
              </span>
              <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
                10% Instant Discount on SBI & HDFC Cards + Unlimited Free Delivery with Prime
              </h2>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                Valid on Mobiles, Electronics, Home Appliances & Fashion orders above ₹3,000. No Cost EMI available.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/prime"
                  className="rounded-full bg-cta px-5 py-2 text-xs font-bold text-cta-foreground hover:bg-cta-hover sm:text-sm"
                >
                  Try Kartly Prime free
                </Link>
                <Link
                  href="/s?tag=deal"
                  className="rounded-full border border-white/40 px-5 py-2 text-xs font-medium text-white hover:bg-white/10 sm:text-sm"
                >
                  Explore eligible deals
                </Link>
              </div>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <div className="relative size-24 overflow-hidden rounded-lg bg-white/95 p-2 shadow-md">
                <Image src="/products/laptop.png" alt="Laptop offer" fill className="object-contain p-2" sizes="96px" />
              </div>
              <div className="relative size-24 overflow-hidden rounded-lg bg-white/95 p-2 shadow-md">
                <Image src="/products/headphones.png" alt="Headphones offer" fill className="object-contain p-2" sizes="96px" />
              </div>
              <div className="relative size-24 overflow-hidden rounded-lg bg-white/95 p-2 shadow-md">
                <Image src="/products/phone-nova.png" alt="Smartphone offer" fill className="object-contain p-2" sizes="96px" />
              </div>
            </div>
          </div>
        </section>

        {/* Category-specific Horizontal Product Carousels */}
        <ProductRail
          title="Electronics, Audio & Laptops"
          products={electronics}
          href="/s?category=electronics"
          linkLabel="See all Electronics"
        />

        <ProductRail
          title="Trending in Mobiles & 5G Smartphones"
          products={mobiles}
          href="/s?category=mobiles"
          linkLabel="See all Mobiles"
          variant="deal"
        />

        <ProductRail
          title="Fashion & Everyday Essentials"
          products={fashion}
          href="/s?category=fashion"
          linkLabel="See all Fashion"
        />

        <ProductRail
          title="Home & Kitchen Upgrades"
          products={homeKitchen}
          href="/s?category=home-kitchen"
          linkLabel="See all Home & Kitchen"
        />

        <ProductRail
          title="Beauty, Skincare & Grooming"
          products={beauty}
          href="/s?category=beauty"
          linkLabel="See all Beauty"
        />

        {/* Recommended for you */}
        <section className="rounded-[4px] bg-card p-4 shadow-xs md:p-5" aria-label="Recommended for you">
          <div className="mb-3 flex flex-wrap items-baseline gap-4">
            <h2 className="text-[19px] font-bold text-foreground md:text-[21px]">Recommended for you</h2>
            <Link href="/s?sort=rating" className="text-[13.5px] font-medium text-link hover:text-link-hover hover:underline">
              See top rated
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 xl:grid-cols-6">
            {recommended.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>

        {/* Recently Viewed Products */}
        <RecentlyViewed />
      </div>
    </main>
  )
}
