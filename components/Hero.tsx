import Link from 'next/link'
import { PHONE_DISPLAY, PHONE_TEL, FOUNDED, priceOf } from '@/lib/site'
import AcUnit from '@/components/AcUnit'
import AcTilt from '@/components/AcTilt'

const quickPrices: [string, string][] = [
  ['AC service', priceOf('ac', 'Service')],
  ['AC repair', priceOf('ac', 'Repair')],
  ['AC installation', priceOf('ac', 'Installation')],
  ['AC gas refill', priceOf('ac', 'Gas refill')],
  ['Fridge repair', priceOf('fridge', 'Repair')],
  ['Washing machine repair', priceOf('washing-machine', 'Repair')],
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-fx" aria-hidden="true">
        <span className="orb a" />
        <span className="orb b" />
        <i style={{ left: '6%', width: 5, height: 5, animationDuration: '11s', animationDelay: '0s' }} /><i style={{ left: '14%', width: 3, height: 3, animationDuration: '9s', animationDelay: '2.5s' }} /><i style={{ left: '22%', width: 6, height: 6, animationDuration: '13s', animationDelay: '5s' }} /><i style={{ left: '31%', width: 4, height: 4, animationDuration: '10s', animationDelay: '1.2s' }} /><i style={{ left: '40%', width: 3, height: 3, animationDuration: '8s', animationDelay: '3.8s' }} /><i style={{ left: '49%', width: 5, height: 5, animationDuration: '12s', animationDelay: '6.4s' }} /><i style={{ left: '58%', width: 4, height: 4, animationDuration: '9s', animationDelay: '0.8s' }} /><i style={{ left: '66%', width: 6, height: 6, animationDuration: '14s', animationDelay: '4.2s' }} /><i style={{ left: '74%', width: 3, height: 3, animationDuration: '10s', animationDelay: '7.1s' }} /><i style={{ left: '82%', width: 5, height: 5, animationDuration: '11s', animationDelay: '2s' }} /><i style={{ left: '90%', width: 4, height: 4, animationDuration: '9s', animationDelay: '5.6s' }} /><i style={{ left: '96%', width: 3, height: 3, animationDuration: '12s', animationDelay: '3.3s' }} />
      </div>
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">AC not cooling? We can usually be there today.</span>
          <h1>AC service and repair in Vadodara</h1>
          <p className="lead">
            Relax Aircon offers fast, premium AC service, AC repair, gas filling and installation, plus
            refrigerator and washing machine repair, at your home across Vadodara. You talk directly to the owner, Azhar Munshi, and you get the
            price before work starts.
          </p>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/book" className="btn btn-primary">Book a visit</Link>
            <a href={`tel:${PHONE_TEL}`} className="btn btn-outline">Call {PHONE_DISPLAY}</a>
          </div>
          <ul className="facts">
            <li><strong>Since {FOUNDED}</strong> in Vadodara</li>
            <li><strong>All major brands</strong> serviced</li>
            <li><strong>Emergency calls</strong> taken 24/7</li>
          </ul>
        </div>
        <div>
          <AcTilt><AcUnit /></AcTilt>
          <aside className="panel" aria-labelledby="price-heading">
          <h2 id="price-heading" style={{ fontSize: '1.25rem' }}>Starting prices</h2>
          <table className="price-table">
            <thead><tr><th scope="col">Service</th><th scope="col">From</th></tr></thead>
            <tbody>
              {quickPrices.map(([name, price]) => (
                <tr key={name}><td>{name}</td><td>{price}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="muted small" style={{ margin: '14px 0 0' }}>
            Spare parts and gas are charged separately. We confirm the full cost after inspection, before any work.{' '}
            <Link href="/services">See all prices</Link>
          </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
