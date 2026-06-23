import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const plans = [
  {
    name: 'Classic', price: 10000, period: 'per night', featured: false,
    features: [
      { text: 'Classic Superior Room', included: true },
      { text: 'Daily Breakfast for 2', included: true },
      { text: 'WiFi & Streaming', included: true },
      { text: 'Pool & Fitness Access', included: true },
      { text: 'Airport Transfer', included: false },
      { text: 'Butler Service', included: false },
      { text: 'Private Dining', included: false },
    ],
  },
  {
    name: 'Signature', price: 14000, period: 'per night', featured: true,
    features: [
      { text: 'Junior Suite', included: true },
      { text: 'Daily Breakfast for 2', included: true },
      { text: 'WiFi & Streaming', included: true },
      { text: 'Pool & Fitness Access', included: true },
      { text: 'Airport Transfer', included: true },
      { text: 'Butler Service', included: false },
      { text: 'Private Dining', included: false },
    ],
  },
  {
    name: 'Deluxe', price: 25000, period: 'per night', featured: false,
    features: [
      { text: 'AC and Room Heater', included: true },
      // { text: 'Full Board (All Meals)', included: true },
      { text: 'WiFi & Streaming', included: true },
      { text: 'Pool & Fitness Access', included: true },
      { text: 'Private Transfers', included: true },
      { text: 'Dedicated Breakfast', included: true },
      { text: 'Private Chef Dinner', included: true },
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <PageBanner
        title="Pricing"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Pricing' }]}
        bgImage="/public/images/image-9.jpg"
      />
      <section className="section-dark" data-testid="pricing-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">Rates & Packages</span>
            <h2 className="section-title">Transparent <em>Pricing</em></h2>
            <div className="gold-line centered" />
            <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', maxWidth: 560, margin: '1.5rem auto 0' }}>
              All rates include complimentary access to our fitness center, pool, and selected activities. Seasonal rates may vary.
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            {plans.map((plan, i) => (
              <div key={i} className="col-lg-4 col-md-6" data-testid={`pricing-card-${i}`}>
                <div className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
                  {plan.featured && (
                    <div style={{ position: 'absolute', top: '-1px', left: '5 0%', transform: 'translateX(-50%)', background: 'var(--gold)', color: '#0f0d0a', fontFamily: 'Poppins, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.3rem 1rem' }}>
                      Most Popular
                    </div>
                  )}
                  <div className="pricing-plan" style={{ marginTop: plan.featured ? '1rem' : 0 }}>{plan.name}</div>
                  <div className="pricing-amount"><sup>$</sup>{plan.price.toLocaleString()}</div>
                  <div className="pricing-period">{plan.period}</div>
                  <ul className="pricing-features">
                    {plan.features.map((f, j) => (
                      <li key={j} className={f.included ? 'included' : ''} style={{ textDecoration: f.included ? 'none' : 'none', opacity: f.included ? 1 : 0.4 }}>
                        <i className={`fas ${f.included ? 'fa-check text-gold' : 'fa-times'} me-2`} style={{ fontSize: '0.75rem' }} />{f.text}
                      </li>
                    ))}
                  </ul>
                  <Link to="/booking" className={plan.featured ? 'btn-gold' : 'btn-outline-gold'} data-testid={`pricing-book-${i}`}>Book This Plan</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <p style={{ color: '#7a6a5a', fontFamily: 'Poppins, sans-serif', fontSize: '0.85rem' }}>
              Need a custom package for a corporate event or special occasion?
              <Link to="/contact" className="ms-2" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Contact our team</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
