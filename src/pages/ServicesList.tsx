import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const services = [
  { id: 1, icon: 'fa-concierge-bell', title: 'Personal Butler', cat: 'Personalized' },
  { id: 2, icon: 'fa-car', title: 'Luxury Transfers', cat: 'Transport' },
  { id: 3, icon: 'fa-utensils', title: 'Private Dining', cat: 'Culinary' },
  { id: 4, icon: 'fa-spa', title: 'Spa & Wellness', cat: 'Wellness' },
  { id: 5, icon: 'fa-dumbbell', title: 'Personal Training', cat: 'Wellness' },
  { id: 6, icon: 'fa-baby', title: 'Childcare', cat: 'Family' },
  { id: 7, icon: 'fa-ring', title: 'Weddings & Events', cat: 'Events' },
  { id: 8, icon: 'fa-briefcase', title: 'Business Services', cat: 'Business' },
  { id: 9, icon: 'fa-ship', title: 'Yacht Charter', cat: 'Exclusive' },
  { id: 10, icon: 'fa-helicopter', title: 'Helicopter Tours', cat: 'Exclusive' },
  { id: 11, icon: 'fa-glass-cheers', title: 'Private Events', cat: 'Events' },
  { id: 12, icon: 'fa-camera', title: 'Photography', cat: 'Personalized' },
];

export default function ServicesList() {
  return (
    <>
      <PageBanner
        title="Services List"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: 'List' }]}
        bgImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
      />
      <section className="section-dark" data-testid="services-list-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">Complete Offering</span>
            <h2 className="section-title">All <em>Services</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-0">
            {services.map((s, i) => (
              <div key={s.id} className="col-lg-4 col-md-6" data-testid={`service-list-item-${s.id}`}>
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid rgba(201,168,108,0.08)', borderRight: (i + 1) % 3 !== 0 ? '1px solid rgba(201,168,108,0.08)' : 'none', display: 'flex', alignItems: 'center', gap: '1.25rem', transition: 'background 0.3s', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(201,168,108,0.04)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ width: 48, height: 48, background: 'rgba(201,168,108,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <i className={`fas ${s.icon} text-gold`} style={{ fontSize: '1.1rem' }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{s.cat}</div>
                    <div style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: '1rem' }}>{s.title}</div>
                  </div>
                  <i className="fas fa-arrow-right text-gold ms-auto" style={{ fontSize: '0.8rem', opacity: 0.5 }} />
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/booking" className="btn-gold" data-testid="services-list-book-btn">Book a Service</Link>
          </div>
        </div>
      </section>
    </>
  );
}
