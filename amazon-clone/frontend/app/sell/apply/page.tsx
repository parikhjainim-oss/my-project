import { SellerApplicationForm } from '@/components/seller-application-form'

export const metadata = { title: 'Seller application' }

export default function SellerApplicationPage() {
  return (
    <main className="mx-auto max-w-3xl px-3 py-8 md:px-5">
      <p className="text-xs font-bold uppercase tracking-wide text-[#e47911]">Kartly seller centre</p>
      <h1 className="mt-2 text-3xl font-extrabold">Open your seller account</h1>
      <p className="mt-2 mb-6 text-sm text-muted-foreground">Create your store profile. Applications are saved to MongoDB with pending review status.</p>
      <SellerApplicationForm />
    </main>
  )
}
