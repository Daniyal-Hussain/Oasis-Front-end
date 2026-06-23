import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const team = [
  { id: 1, name: 'Mr.Kashif Hassan', role: 'Founder & CEO', img: '/public/image.png', bio: '30+ years in luxury hospitality across Europe and Asia.' },
  { id: 2, name: 'XYZ', role: 'General Manager', img: 'https://randomuser.me/api/portraits/women/45.jpg', bio: 'Formerly of The Peninsula Hong Kong and Aman Resorts.' },
  { id: 3, name: 'Mr.Ali Raza', role: 'Executive Chef', img: 'https://randomuser.me/api/portraits/men/22.jpg', bio: 'Two Michelin stars, trained in Paris, Tokyo, and New York.' },
  { id: 4, name: 'Mrs.Amara', role: 'Head of Wellness', img: 'https://randomuser.me/api/portraits/women/31.jpg', bio: 'Certified in Ayurveda, Thai massage, and integrative wellness.' },
  { id: 5, name: 'ABC', role: 'Head Sommelier', img: 'https://randomuser.me/api/portraits/men/43.jpg', bio: 'Master Sommelier with a cellar of 15,000 fine wines.' },
  { id: 6, name: 'Mrs.Yiki', role: 'Design Director', img: 'https://randomuser.me/api/portraits/women/56.jpg', bio: 'Award-winning interior designer behind our signature aesthetic.' },
  { id: 7, name: 'Mrs.Shakir Hussain', role: 'Director of Events', img: 'https://randomuser.me/api/portraits/men/61.jpg', bio: 'Has orchestrated over 500 weddings and gala events worldwide.' },
  { id: 8, name: 'Mrs.Rizawan Haider', role: 'Head Concierge', img: 'https://randomuser.me/api/portraits/women/72.jpg', bio: 'Les Clefs d\'Or member with insider knowledge of every destination.' },
];

export default function Team() {
  return (
    <>
      <PageBanner
        title="Our Team"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Team' }]}
        bgImage="/public/images/image-4.jpg"
      />
      <section className="section-dark" data-testid="team-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">The People Behind the Experience</span>
            <h2 className="section-title">Meet Our <em>Team</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {team.map(member => (
              <div key={member.id} className="col-lg-3 col-md-6" data-testid={`team-member-${member.id}`}>
                <div className="team-card" style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.1)', overflow: 'hidden' }}>
                  <div className="team-card-img">
                    <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '0.25rem', fontSize: '1.1rem' }}>{member.name}</h5>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{member.role}</div>
                    <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', color: '#7a6a5a', margin: '0 0 1rem', lineHeight: '1.7' }}>{member.bio}</p>
                    <div className="d-flex gap-2">
                      {['linkedin', 'twitter', 'instagram'].map(net => (
                        <a key={net} href="#" style={{ width: 30, height: 30, border: '1px solid rgba(201,168,108,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', textDecoration: 'none', fontSize: '0.72rem', transition: 'all 0.3s' }}>
                          <i className={`fab fa-${net}`} />
                        </a>
                      ))}
                      <Link to={`/team-details/${member.id}`} style={{ marginLeft: 'auto', fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', color: 'var(--gold)', textDecoration: 'none', display: 'flex', alignItems: 'center' }} data-testid={`team-profile-${member.id}`}>
                        Profile <i className="fas fa-arrow-right ms-1" style={{ fontSize: '0.65rem' }} />
                      </Link>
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
