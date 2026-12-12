import Link from 'next/link'
import { BarChart3, Globe, PackageCheck, ShieldCheck } from 'lucide-react'

export default function SellPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-3 py-6 md:px-5">
      <section className="rounded-lg bg-gradient-to-r from-nav to-nav-2 px-6 py-10 text-white shadow-xs md:px-10">
        <span className="inline-block rounded-xs bg-[#ff9900] px-2.5 py-0.5 text-xs font-bold uppercase text-nav">
          Sell on Kartly.in
        </span>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Reach millions of shoppers across India
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-white/85">
          Launch your online store in minutes with zero upfront subscription fees, nationwide shipping via Fulfilment by Kartly, and timely 7-day payouts.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/sell/apply"
            className="rounded-full bg-cta px-6 py-2.5 text-sm font-bold text-cta-foreground hover:bg-cta-hover"
          >
            Start Selling
          </Link>
          <Link
            href="/s"
            className="rounded-full border border-white/40 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10"
          >
            Explore Marketplace
          </Link>
        </div>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Globe, title: 'Pan-India Reach', desc: 'Deliver to 19,000+ pincodes across every Indian state and union territory.' },
          { icon: PackageCheck, title: 'Easy Fulfilment', desc: 'Store products in Kartly fulfilment centres and we handle packing and delivery.' },
          { icon: ShieldCheck, title: 'Secure Payments', desc: 'Receive direct bank payouts every 7 days with transparent fee tracking.' },
          { icon: BarChart3, title: 'Growth Insights', desc: 'Real-time analytics, sponsored ads, and festive event participation.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-[4px] bg-card p-5 shadow-xs">
            <Icon className="mb-2 size-6 text-[#e47911]" aria-hidden />
            <h2 className="text-base font-bold">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{desc}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
