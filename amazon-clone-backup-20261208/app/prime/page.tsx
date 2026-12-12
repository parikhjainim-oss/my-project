import Link from 'next/link'
import { Check, Film, ShieldCheck, Truck, Zap } from 'lucide-react'
import { ProductRail } from '@/components/product/product-rail'
import { getByTag } from '@/lib/catalog'

export default function PrimePage() {
  const deals = getByTag('deal')
  return (
    <main className="mx-auto max-w-[1500px] pb-8">
      <section className="bg-gradient-to-r from-[#0f2942] via-[#1b4670] to-[#0f2942] px-6 py-12 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-xs bg-[#00a8e1] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
            Kartly Prime
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            One membership, many benefits across India
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
            Enjoy unlimited FREE One-Day & Same-Day delivery, early access to Great Summer Sale deals, and exclusive bank discounts.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/s?tag=deal"
              className="rounded-full bg-cta px-7 py-2.5 text-sm font-bold text-cta-foreground hover:bg-cta-hover"
            >
              Explore Prime Deals
            </Link>
            <Link
              href="/account"
              className="rounded-full border border-white/50 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10"
            >
              Manage Membership
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-6 flex max-w-[1500px] flex-col gap-6 px-3 md:px-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Truck, title: 'FREE Fast Delivery', desc: '1-day and 2-day delivery across 19,000+ Indian pincodes with no minimum order.' },
            { icon: Zap, title: 'Early Deal Access', desc: 'Shop Lightning Deals and festive sales 24 hours before everyone else.' },
            { icon: Film, title: 'Entertainment Included', desc: 'Stream trending shows, movies, and music ad-free on any device.' },
            { icon: ShieldCheck, title: '5% Unlimited Cashback', desc: 'Earn extra cashback on every Kartly.in order with Kartly Pay.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-[4px] bg-card p-5 shadow-xs">
              <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#00a8e1]/15 text-[#007eb9]">
                <Icon className="size-5" aria-hidden />
              </div>
              <h2 className="text-base font-bold">{title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[4px] bg-card p-6 shadow-xs">
          <h2 className="mb-3 text-lg font-bold">Popular Prime Plans</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { name: 'Prime Shopping Edition', price: '₹399 / year', perks: ['Free 1-day delivery', 'Early sale access', 'No minimum order'] },
              { name: 'Prime Annual', price: '₹1,499 / year', perks: ['All delivery benefits', 'Prime Video & Music', '5% Pay cashback'] },
              { name: 'Prime Monthly', price: '₹299 / month', perks: ['Full Prime benefits', 'Cancel anytime', 'Instant activation'] },
            ].map((plan) => (
              <div key={plan.name} className="flex flex-col justify-between rounded-md border border-border p-4">
                <div>
                  <h3 className="font-bold">{plan.name}</h3>
                  <p className="mt-1 text-xl font-extrabold text-link">{plan.price}</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-1.5">
                        <Check className="size-3.5 text-success" aria-hidden /> {perk}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/login"
                  className="mt-4 block rounded-full bg-cta py-2 text-center text-xs font-bold text-cta-foreground hover:bg-cta-hover"
                >
                  Start 30-day free trial
                </Link>
              </div>
            ))}
          </div>
        </div>

        <ProductRail title="Exclusive Prime-eligible Deals" products={deals} href="/s?tag=deal" variant="deal" />
      </div>
    </main>
  )
}
