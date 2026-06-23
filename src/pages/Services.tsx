import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const services = [
  { id: 1, icon: 'fa-concierge-bell', title: 'Personal Butler Service', desc: 'Dedicated butlers available 24/7 to fulfill every request with discretion and grace.', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80' },
  { id: 2, icon: 'fa-car', title: 'Luxury Transfers', desc: 'Fleet of Rolls-Royce, Bentley, and Mercedes vehicles for seamless airport and city transfers.', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80' },
  { id: 3, icon: 'fa-utensils', title: 'Private Dining', desc: 'Exclusive in-room or terrace dining experiences curated by our Michelin-starred chefs.', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80' },
  { id: 4, icon: 'fa-baby', title: 'Childcare Services', desc: 'Professional nannies and dedicated kids\' clubs with age-appropriate activities and care.', img: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=600&q=80' },
  { id: 5, icon: 'fa-ring', title: 'Wedding & Events', desc: 'Full-service wedding and event planning from intimate gatherings to grand celebrations.', img: 'https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=600&q=80' },
  { id: 6, icon: 'fa-briefcase', title: 'Business Services', desc: 'Private conference rooms, secretarial support, and high-speed connectivity for executives.', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80' },
];

export default function Services() {
  return (
    <>
      <PageBanner
        title="Our Services"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Services' }]}
        bgImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
      />
      <section className="section-dark" data-testid="services-page-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">Bespoke</span>
            <h2 className="section-title">Curated <em>Services</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {services.map(s => (
              <div key={s.id} className="col-lg-4 col-md-6" data-testid={`service-item-${s.id}`}>
                <div className="room-card h-100">
                  <div className="room-card-img" style={{ height: '220px' }}>
                    <img src={s.img} alt={s.title} loading="lazy" />
                  </div>
                  <div className="room-card-body">
                    <div className="amenity-icon mb-3" style={{ width: 44, height: 44, background: 'rgba(201,168,108,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className={`fas ${s.icon} text-gold`} />
                    </div>
                    <h4 className="room-card-title" style={{ fontSize: '1.15rem' }}>{s.title}</h4>
                    <p style={{ color: '#7a6a5a', fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>{s.desc}</p>
                    <Link to={`/service-details/${s.id}`} className="btn-outline-gold" data-testid={`service-learn-${s.id}`}>Learn More</Link>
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
