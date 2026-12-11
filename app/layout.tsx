import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileContactBar from '@/components/MobileContactBar'
import MotionInit from '@/components/MotionInit'
import {
  SITE_URL, BUSINESS_NAME, OWNER, FOUNDED, PHONE_TEL, HOURS, AREAS, SERVICES, GOOGLE_PROFILE_URL,
} from '@/lib/site'

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' })
const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-display', display: 'swap' })

const description =
  'AC service and repair at home in Vadodara: gas filling, installation, AMC, fridge and washing machine repair. Same-day visits. Call +91 70432 45355.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AC Service and Repair in Vadodara | Relax Aircon',
    template: '%s | Relax Aircon',
  },
  description,
  applicationName: BUSINESS_NAME,
  // Canonical and og:url/title/description are set per page; sharing them here would point every page at the homepage.
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BUSINESS_NAME,
  },
  twitter: { card: 'summary_large_image', title: 'Relax Aircon, Vadodara', description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
  other: { 'google-adsense-account': 'ca-pub-8760234630692712' },
}

export const viewport: Viewport = { themeColor: '#07162b', width: 'device-width', initialScale: 1 }

const schema = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  telephone: PHONE_TEL,
  founder: { '@type': 'Person', name: OWNER },
  foundingDate: String(FOUNDED),
  priceRange: '₹₹',
  image: `${SITE_URL}/opengraph-image`,
  logo: `${SITE_URL}/logo`,
  address: { '@type': 'PostalAddress', addressLocality: 'Vadodara', addressRegion: 'Gujarat', addressCountry: 'IN' },
  sameAs: [GOOGLE_PROFILE_URL],
  areaServed: [{ '@type': 'City', name: 'Vadodara' }, ...AREAS.map(a => ({ '@type': 'Place', name: `${a}, Vadodara` }))],
  openingHoursSpecification: HOURS.map(h => ({
    '@type': 'OpeningHoursSpecification', dayOfWeek: h.schemaDays, opens: h.opens, closes: h.closes,
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Appliance services',
    itemListElement: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.description } })),
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Navbar />
        <MotionInit />
        <div id="main">{children}</div>
        <MobileContactBar />
        <Footer />
      </body>
    </html>
  )
}
