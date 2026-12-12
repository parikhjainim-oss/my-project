import Image from 'next/image'
import Link from 'next/link'

export type QuadItem = { label: string; image: string; href: string; badge?: string }

export function QuadCard({
  title,
  items,
  href,
  linkLabel = 'See more',
}: {
  title: string
  items: QuadItem[]
  href: string
  linkLabel?: string
}) {
  return (
    <section className="flex h-full flex-col rounded-[4px] bg-card p-4 shadow-xs md:p-5">
      <h2 className="mb-3 min-h-[3.25rem] line-clamp-2 text-[18px] font-bold leading-snug text-foreground md:text-[20px]">
        {title}
      </h2>
      <ul className="grid flex-1 grid-cols-2 gap-x-3 gap-y-3">
        {items.map((it) => (
          <li key={it.label}>
            <Link href={it.href} className="group flex flex-col gap-1">
              <span className="relative block aspect-square overflow-hidden rounded-[3px] bg-[#f7f7f7]">
                <Image
                  src={it.image || '/placeholder.svg'}
                  alt={it.label}
                  fill
                  sizes="(min-width: 1024px) 160px, 40vw"
                  className="object-contain p-2 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                />
                {it.badge && (
                  <span className="absolute bottom-1.5 right-1.5 rounded-full bg-cta px-2 py-0.5 text-[10px] font-bold text-cta-foreground shadow-xs">
                    {it.badge}
                  </span>
                )}
              </span>
              <span className="truncate text-[12px] text-foreground group-hover:text-link-hover">{it.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={href} className="mt-4 w-fit text-[13px] font-medium text-link hover:text-link-hover hover:underline">
        {linkLabel}
      </Link>
    </section>
  )
}

export function SinglePromoCard({
  title,
  image,
  caption,
  href,
  linkLabel = 'Explore more',
  badge,
}: {
  title: string
  image: string
  caption: string
  href: string
  linkLabel?: string
  badge?: string
}) {
  return (
    <section className="flex h-full flex-col rounded-[4px] bg-card p-4 shadow-xs md:p-5">
      <h2 className="mb-3 min-h-[3.25rem] line-clamp-2 text-[18px] font-bold leading-snug text-foreground md:text-[20px]">
        {title}
      </h2>
      <Link href={href} className="group relative flex flex-1 flex-col">
        <span className="relative block min-h-[200px] flex-1 overflow-hidden rounded-[3px] bg-[#f7f7f7]">
          <Image
            src={image || '/placeholder.svg'}
            alt={caption}
            fill
            sizes="(min-width: 1024px) 320px, 80vw"
            className="object-contain p-5 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
          {badge && (
            <span className="absolute left-2.5 top-2.5 rounded-sm bg-deal px-2 py-0.5 text-xs font-bold text-white">
              {badge}
            </span>
          )}
        </span>
        <span className="mt-2 truncate text-xs text-muted-foreground group-hover:text-link-hover">{caption}</span>
      </Link>
      <Link href={href} className="mt-3 w-fit text-[13px] font-medium text-link hover:text-link-hover hover:underline">
        {linkLabel}
      </Link>
    </section>
  )
}
