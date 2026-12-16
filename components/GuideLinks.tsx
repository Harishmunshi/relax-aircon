import Link from 'next/link'
import { GUIDES } from '@/lib/guides'

const PICKS = ['ac-not-cooling', 'ac-service-cost-vadodara', 'ac-tonnage-for-bedroom', 'fridge-not-cooling', 'ac-gas-leak-signs', 'ac-water-leaking']

/** Homepage links to the help guides, so visitors and search engines can find them. */
export default function GuideLinks() {
  const guides = PICKS.map(slug => GUIDES.find(g => g.slug === slug)).filter((g): g is NonNullable<typeof g> => Boolean(g))
  return (
    <section className="section section-alt" aria-labelledby="guides-heading">
      <div className="wrap">
        <span className="eyebrow">Help guides</span>
        <h2 id="guides-heading">Answers before you call</h2>
        <p className="lead" style={{ marginBottom: 32 }}>
          Plain explanations of the problems people ask us about most, with what to check yourself and when to call.
        </p>
        <div className="guide-grid">
          {guides.map(g => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="panel guide-card">
              <h3>{g.title}</h3>
              <p className="muted small">{g.description}</p>
              <span className="more">Read the guide</span>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 24 }}><Link href="/guides">See all AC help guides</Link></p>
      </div>
    </section>
  )
}
