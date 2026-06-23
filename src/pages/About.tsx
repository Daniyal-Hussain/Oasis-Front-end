import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const values = [
  { icon: 'fa-gem', title: 'Unparalleled Luxury', desc: 'Every detail is curated to deliver an experience of supreme comfort, beauty, and refinement.' },
  { icon: 'fa-heart', title: 'Passionate Hospitality', desc: 'Our team goes beyond service — we create personal connections and lasting memories.' },
  { icon: 'fa-leaf', title: 'Sustainable Elegance', desc: 'We balance opulence with environmental responsibility to protect our beautiful surroundings.' },
  { icon: 'fa-star', title: 'Award-Winning Excellence', desc: 'Recognized globally for our commitment to setting new standards in luxury hospitality.' },
];

export default function About() {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
        bgImage="/public/images/image-7.jpg"
      />

      {/* Story Section */}
      <section className="section-dark" data-testid="about-story-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="position-relative">
                <img
                  src="/public/images/image-4.jpg"
                  alt="Hotel Exterior"
                  className="w-100"
                  style={{ height: '500px', objectFit: 'cover' }}
                  data-testid="about-story-img"
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '30px',
                    left: '-30px',
                    background: 'var(--gold)',
                    color: '#0f0d0a',
                    padding: '1.5rem 2rem',
                  }}
                >
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>2020 </div>
                  <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Year Founded</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="100">
              <span className="section-subtitle">Our Story</span>
              <h2 className="section-title">A Legacy of <em>Excellence</em></h2>
              <div className="gold-line" />
              <p style={{ color: '#9a8a7a', lineHeight: '1.9', marginBottom: '1.25rem', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>
                Founded in 2020 by visionary hotelier Étienne Beaumont, Lucxorio was born from a singular
                dream: to create a sanctuary where the world's most discerning guests could escape the
                ordinary and immerse themselves in authentic luxury.
              </p>
              <p style={{ color: '#9a8a7a', lineHeight: '1.9', marginBottom: '2rem', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>
                Over 5 years, that dream has grown into an award-winning resort recognized by Forbes,
                Condé Nast Traveler, and the World Travel Awards — yet our guiding principle remains
                unchanged: every guest deserves to feel like royalty.
              </p>
              <Link to="/booking" className="btn-gold" data-testid="about-book-btn">Reserve Your Stay</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-dark-2" data-testid="values-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">Our Philosophy</span>
            <h2 className="section-title">What <em>Defines</em> Us</h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {values.map((v, i) => (
              <div key={i} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={i * 80} data-testid={`value-${i}`}>
                <div className="service-card text-center">
                  <div className="service-icon"><i className={`fas ${v.icon}`} /></div>
                  <h5>{v.title}</h5>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div style={{ background: '#0a0806', borderTop: '1px solid rgba(201,168,108,0.1)', borderBottom: '1px solid rgba(201,168,108,0.1)' }}>
        <div className="container">
          <div className="row g-0">
            {[
              { number: '11+', label: 'Luxury Rooms' },
              { number: '98%', label: 'Satisfaction Rate' },
              { number: '10+', label: 'Team Members' },
            ].map((s, i) => (
              <div key={i} className="col-md-3 stat-item" data-aos="fade-up" data-aos-delay={i * 60} data-testid={`about-stat-${i}`}>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Preview */}
      <section className="section-dark" data-testid="team-preview-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">Our People</span>
            <h2 className="section-title">Meet the <em>Team</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4 justify-content-center">
            {[
              { name: 'Mr.Kashif Hassan', role: 'Founder & CEO', img: 'https://randomuser.me/api/portraits/men/75.jpg' },
              { name: 'XYZ', role: 'General Manager', img: 'https://randomuser.me/api/portraits/women/45.jpg' },
              { name: 'Mr.Ali Raza', role: 'Executive Chef', img: 'https://randomuser.me/api/portraits/men/22.jpg' },
              { name: 'Mrs.Amara', role: 'Head of Wellness', img: 'https://randomuser.me/api/portraits/women/31.jpg' },
            ].map((member, i) => (
              <div key={i} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={i * 80} data-testid={`team-preview-${i}`}>
                <div className="team-card">
                  <div className="team-card-img">
                    <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="team-card-overlay">
                    <h5>{member.name}</h5>
                    <div className="role">{member.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4" data-aos="fade-up">
            <Link to="/team" className="btn-outline-gold" data-testid="meet-team-btn">Meet Full Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
