import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const serviceData: Record<string, { title: string; desc: string; img: string; features: string[] }> = {
  '1': {
    title: 'Personal Butler Service',
    desc: 'Our distinguished butler service represents the pinnacle of personalized hospitality. Each guest is assigned a dedicated butler — a consummate professional trained in the finest traditions of service — who anticipates your needs before you express them. From unpacking your luggage and drawing a bespoke bath to arranging private excursions and curating your dining preferences, your butler is your personal ambassador to a world of effortless luxury.',
    img: '/public/images/image-3.jpg',
    features: ['24/7 Availability', 'Personalized Preferences Tracking', 'Private Excursion Arrangements', 'In-Room Dining Coordination', 'Wardrobe & Packing Service', 'Restaurant & Activity Reservations'],
  },
  '2': {
    title: 'Luxury Transfer Service',
    desc: 'Arrive and depart in the style befitting a Oasis BaseCamp Katpana guest. Our fleet of meticulously maintained luxury vehicles — including Rolls-Royce Phantoms, Bentley Mulsannes, and Mercedes S-Class — ensures seamless, private, and supremely comfortable transport to and from all major airports, helipads, and destinations. Each journey is handled with the same commitment to excellence that defines every aspect of Oasis BaseCamp.',
    img: '/public/images/image-6.jpg',
    features: ['Airport & Helipad Transfers', 'Rolls-Royce & Bentley Fleet', 'Professional Chauffeurs', 'City Tours Available', 'yacht & Marina Transfers', 'Flight Tracking for On-Time Pickup'],
  },
};

export default function ServiceDetails() {
  const { id } = useParams<{ id: string }>();
  const service = serviceData[id || '1'] || serviceData['1'];

  return (
    <>
      <PageBanner
        title={service.title}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Services', path: '/services' }, { label: service.title }]}
        bgImage={service.img}
      />
      <section className="section-dark" data-testid="service-details-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <img src={service.img} alt={service.title} className="w-100 mb-4" style={{ height: '420px', objectFit: 'cover' }} data-testid="service-detail-img" />
              <span className="section-subtitle">Our Services</span>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>{service.title}</h2>
              <div className="gold-line" />
              <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', marginTop: '1.5rem' }}>{service.desc}</p>
            </div>
            <div className="col-lg-4">
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.2)', padding: '2rem', position: 'sticky', top: '100px' }}>
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.5rem' }}>Service Highlights</h5>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem' }}>
                  {service.features.map((f, i) => (
                    <li key={i} style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', color: '#c8b898', padding: '0.6rem 0', borderBottom: '1px solid rgba(201,168,108,0.08)', display: 'flex', alignItems: 'center', gap: '0.75rem' }} data-testid={`service-feature-${i}`}>
                      <i className="fas fa-check text-gold" style={{ fontSize: '0.75rem', flexShrink: 0 }} />{f}
                    </li>
                  ))}
                </ul>
                <Link to="/booking" className="btn-gold d-block text-center" data-testid="service-book-btn">Request This Service</Link>
                <Link to="/services" className="btn-outline-gold d-block text-center mt-2" data-testid="back-services-btn">All Services</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
