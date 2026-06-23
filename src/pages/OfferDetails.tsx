import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const offerData: Record<string, { title: string; discount: string; img: string; desc: string; includes: string[]; terms: string[] }> = {
  '1': {
    title: 'Romantic Escape Package', discount: '30% OFF',
    img: '/public/image.png',
    desc: 'Celebrate love in the most extraordinary setting imaginable. Our Romantic Escape Package has been designed for couples seeking a perfect blend of intimacy, indulgence, and unforgettable experiences. From the moment you arrive, every detail speaks the language of love.',
    includes: ['Ocean-View Suite (3 nights minimum)', 'Couples Spa Treatment (120 mins)', 'Private Beach Dinner for Two', 'Daily Champagne & Strawberries', 'Sunset Cruise (2 hours)', 'Late Checkout until 3 PM', 'Complimentary Room Decoration'],
    terms: ['Valid for new bookings only', 'Minimum 3-night stay required', 'Subject to availability', 'Cannot be combined with other offers', 'Valid until June 30, 2025'],
  },
  '2': {
    title: 'Early Bird Summer Special', discount: '25% OFF',
    img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80',
    desc: 'Plan ahead and be rewarded. Our Early Bird Summer Special offers exceptional savings for guests who book at least 60 days in advance. Enjoy the full Lucxorio experience at a fraction of the regular rate, with all the inclusions you deserve.',
    includes: ['Any Room Category', 'Complimentary Daily Breakfast', 'Early Check-In from 12 PM', 'Late Checkout until 2 PM', 'Welcome Fruit Basket', 'Pool & Fitness Access', '10% Spa Discount'],
    terms: ['Must book 60+ days in advance', 'Fully prepaid, non-refundable', 'All room categories eligible', 'Valid for arrivals July 31, 2025', 'Based on standard seasonal rates'],
  },
};

export default function OfferDetails() {
  const { id } = useParams<{ id: string }>();
  const offer = offerData[id || '1'] || offerData['1'];

  return (
    <>
      <PageBanner
        title={offer.title}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Offers', path: '/offers' }, { label: offer.title }]}
        bgImage={offer.img}
      />
      <section className="section-dark" data-testid="offer-details-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <img src={offer.img} alt={offer.title} className="w-100 mb-4" style={{ height: '420px', objectFit: 'cover' }} data-testid="offer-detail-img" />
              <div style={{ display: 'inline-block', background: 'var(--gold)', color: '#0f0d0a', fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.85rem', padding: '0.4rem 1.25rem', marginBottom: '1.5rem' }}>
                {offer.discount}
              </div>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>{offer.title}</h2>
              <div className="gold-line" />
              <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', marginTop: '1.5rem', marginBottom: '2rem' }}>{offer.desc}</p>
              <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.25rem' }}>What's Included</h5>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2.5rem' }}>
                {offer.includes.map((item, i) => (
                  <li key={i} style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.87rem', color: '#c8b898', padding: '0.6rem 0', borderBottom: '1px solid rgba(201,168,108,0.08)', display: 'flex', alignItems: 'center', gap: '0.75rem' }} data-testid={`offer-include-${i}`}>
                    <i className="fas fa-check text-gold" style={{ flexShrink: 0 }} />{item}
                  </li>
                ))}
              </ul>
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '1.5rem' }}>
                <h6 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1rem' }}>Terms & Conditions</h6>
                {offer.terms.map((term, i) => (
                  <div key={i} style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.8rem', color: '#7a6a5a', padding: '0.3rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <i className="fas fa-dot-circle text-gold" style={{ fontSize: '0.5rem', flexShrink: 0 }} />{term}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-4">
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.2)', padding: '2rem', position: 'sticky', top: '100px' }}>
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.5rem' }}>Book This Offer</h5>
                <div className="form-luxury">
                  <div className="mb-3">
                    <label>Check-In Date</label>
                    <input type="date" className="form-control" data-testid="offer-checkin" />
                  </div>
                  <div className="mb-3">
                    <label>Check-Out Date</label>
                    <input type="date" className="form-control" data-testid="offer-checkout" />
                  </div>
                  <div className="mb-4">
                    <label>Guests</label>
                    <select className="form-select" data-testid="offer-guests">
                      <option>2 Adults</option>
                      <option>1 Adult</option>
                    </select>
                  </div>
                  <Link to="/booking" className="btn-gold d-block text-center" data-testid="offer-book-btn">Reserve This Package</Link>
                  <Link to="/offers" className="btn-outline-gold d-block text-center mt-2" data-testid="back-offers-btn">All Offers</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
