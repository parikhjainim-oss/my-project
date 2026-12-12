import Link from 'next/link'
import { CreditCard, HelpCircle, MapPin, Package, RotateCcw, ShieldCheck } from 'lucide-react'

export default function CustomerServicePage() {
  const topics = [
    { icon: Package, title: 'Your Orders', desc: 'Track packages, edit or cancel recent orders', href: '/orders' },
    { icon: RotateCcw, title: 'Returns & Refunds', desc: 'Return items or check refund status', href: '/orders' },
    { icon: MapPin, title: 'Manage Addresses', desc: 'Add, edit, or select your delivery pincode', href: '/account#addresses' },
    { icon: CreditCard, title: 'Payment Settings', desc: 'UPI, Credit/Debit cards, EMI & Cash on Delivery', href: '/checkout' },
    { icon: ShieldCheck, title: 'Account Security', desc: 'Sign in, update password or profile details', href: '/account' },
    { icon: HelpCircle, title: 'Kartly Prime Help', desc: 'Delivery benefits, trial info, and deals', href: '/prime' },
  ]

  return (
    <main className="mx-auto max-w-[1100px] px-3 py-6 md:px-5">
      <div className="rounded-[4px] bg-nav-2 px-6 py-7 text-white shadow-xs">
        <h1 className="text-2xl font-bold sm:text-3xl">Hello. What can we help you with?</h1>
        <p className="mt-1 text-sm text-white/80">
          Quick self-service options for your orders, deliveries, and account on Kartly.in.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map(({ icon: Icon, title, desc, href }) => (
          <Link
            key={title}
            href={href}
            className="flex items-start gap-4 rounded-[4px] border border-border bg-card p-5 shadow-xs transition-colors hover:bg-secondary/60"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-[#e47911]">
              <Icon className="size-5" aria-hidden />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">{title}</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-6 rounded-[4px] bg-card p-5 shadow-xs">
        <h2 className="mb-3 text-lg font-bold">Frequently Asked Questions</h2>
        <div className="divide-y divide-border text-sm">
          <div className="py-3">
            <p className="font-bold">How do I qualify for FREE delivery?</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Orders of ₹499 or more qualify for FREE standard delivery across India. Orders under ₹499 carry a ₹40 delivery fee.
            </p>
          </div>
          <div className="py-3">
            <p className="font-bold">Can I cancel an order after placing it?</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Yes! Visit <Link href="/orders" className="text-link hover:underline">Your Orders</Link> and click &ldquo;Cancel order&rdquo; before it is delivered.
            </p>
          </div>
          <div className="py-3">
            <p className="font-bold">Is this an official Amazon website?</p>
            <p className="mt-1 text-xs text-muted-foreground">
              No. Kartly.in is an independent educational e-commerce demo storefront inspired by Indian online marketplaces. No real payments or deliveries occur.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
