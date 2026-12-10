import Link from 'next/link'
import { BRAND_PAGES } from '@/lib/brands'

/** A slow scrolling line of the AC brands we service. Each name links to its brand page. */
export default function BrandsMarquee() {
  const items = BRAND_PAGES.map(b => (
    <li key={b.slug}><Link href={`/${b.slug}`} tabIndex={-1}>{b.brand}</Link></li>
  ))
  return (
    <section className="marquee" aria-label="AC brands we service">
      <p className="marquee-label">We service</p>
      <div className="marquee-mask">
        <ul className="marquee-track">{items}</ul>
        <ul className="marquee-track" aria-hidden="true">{items}</ul>
      </div>
    </section>
  )
}
