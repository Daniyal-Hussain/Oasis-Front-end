import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const offers = [
  { id: 1, title: 'Romantic Escape Package', discount: '30% OFF', validUntil: 'June 30, 2025', img: '/public/images/image-1.jpg', desc: 'Celebrate love with our curated romantic package: ocean-view suite, couples spa, private beach dinner, and daily champagne.' },
  { id: 2, title: 'Early Bird Summer Special', discount: '25% OFF', validUntil: 'July 31, 2025', img: '/public/images/image-2.jpg', desc: 'Book 60 days in advance and save 25% on any room category. Includes complimentary breakfast and late checkout.' },
  { id: 3, title: 'Luxury Wellness Retreat', discount: '20% OFF', validUntil: 'August 31, 2025', img: '/public/images/image-3.jpg', desc: 'A 5-night immersive wellness journey with daily spa treatments, yoga sessions, nutritionist consultation, and healthy cuisine.' },
  { id: 4, title: 'Family Luxury Experience', discount: '15% OFF', validUntil: 'September 30, 2025', img: '/public/images/image-4.jpg', desc: 'Bring the whole family! Enjoy a spacious villa, complimentary kids\' activities, babysitting services, and a private pool.' },
  { id: 5, title: 'Corporate & Event Package', discount: 'Custom Rates', validUntil: 'Year-Round', img: '/public/images/image-5.jpg', desc: 'Exclusive rates for corporate bookings of 10+ rooms. Includes dedicated event coordinator, AV equipment, and full catering.' },
  { id: 6, title: 'Honeymoon in Paradise', discount: 'Includes Extras', validUntil: 'Year-Round', img: '/public/images/image-6.jpg', desc: 'Begin forever in style. Our honeymoon package includes a sunset cruise, private villa, couples massage, and more.' },
];

export default function Offers() {
  return (
    <>
      <PageBanner
        title="Special Offers"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Offers' }]}
        bgImage="/public/images/image-6.jpg"
      />
      <section className="section-dark" data-testid="offers-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">Exclusive Deals</span>
            <h2 className="section-title">Curated <em>Offers</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {offers.map(offer => (
              <div key={offer.id} className="col-lg-4 col-md-6" data-testid={`offer-card-${offer.id}`}>
                <div className="offer-card">
                  <img src={offer.img} alt={offer.title} />
                  <div className="offer-badge">{offer.discount}</div>
                  <div className="offer-overlay">
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Valid Until: {offer.validUntil}
                    </div>
                    <h4 style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: '1.3rem', marginBottom: '0.75rem' }}>{offer.title}</h4>
                    <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.83rem', color: 'rgba(255,255,255,0.75)', lineHeight: '1.7', marginBottom: '1.25rem' }}>{offer.desc}</p>
                    <div className="d-flex gap-2">
                      <Link to={`/offer-details/${offer.id}`} className="btn-outline-gold" style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }} data-testid={`offer-details-${offer.id}`}>Details</Link>
                      <Link to="/booking" className="btn-gold" style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }} data-testid={`offer-book-${offer.id}`}>Book Now</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
