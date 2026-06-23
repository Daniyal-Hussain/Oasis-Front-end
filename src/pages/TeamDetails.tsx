import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const members: Record<string, { name: string; role: string; img: string; bio: string; skills: string[]; awards: string[] }> = {
  '1': {
    name: 'Mr.Kashif Hassan', role: 'Founder & CEO',
    img: 'https://randomuser.me/api/portraits/men/75.jpg',
    bio: 'Mr.Kashif Hassan founded Oasis Resort in 2020 with a singular vision: to create a sanctuary where the world\'s most discerning guests could experience genuine luxury in an environment of natural beauty. Born in Skardu to a family of restaurateurs, Mr.Kashif Hassan developed his passion for hospitality at a young age, going on to work at some of the world\'s finest properties before channeling that knowledge into Oasis Resort.',
    skills: ['Strategic Leadership', 'Hotel Development', 'Brand Vision', 'Guest Relations', 'Sustainable Luxury'],
    awards: ['/'],
  },
  '3': {
    name: 'Mr.Ali Raza', role: 'Executive Chef',
    img: 'https://randomuser.me/api/portraits/men/22.jpg',
    bio: 'Mr.Ali Raza arrived at Oasis Resort after earning his second Michelin star at Restaurant Aurélie in Paris. His culinary journey has taken him through the kitchens of Tokyo, New York, and Copenhagen, where he absorbed the philosophies of the world\'s most innovative chefs. At Oasis Resort, Marco expresses a deeply personal cuisine rooted in seasonal produce, technical precision, and emotional storytelling.',
    skills: ['Pakistan Foods', 'Seasonal Menu Design', 'Staff Training', 'GB cultural Foods', 'Chaines Foods'],
    awards: ['/'],
  },
};

export default function TeamDetails() {
  const { id } = useParams<{ id: string }>();
  const member = members[id || '1'] || members['1'];

  return (
    <>
      <PageBanner
        title={member.name}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Team', path: '/team' }, { label: member.name }]}
        bgImage="/public/images/image-6.jpg"
      />
      <section className="section-dark" data-testid="team-details-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <img src={member.img} alt={member.name} className="w-100 mb-3" style={{ height: '420px', objectFit: 'cover', border: '1px solid rgba(201,168,108,0.2)' }} data-testid="team-detail-img" />
              <div className="social-links mb-3">
                {['linkedin-in', 'twitter', 'instagram', 'facebook-f'].map(net => (
                  <a key={net} href="#"><i className={`fab fa-${net}`} /></a>
                ))}
              </div>
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '1.5rem' }}>
                <h6 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1rem' }}>Awards & Recognition</h6>
                {member.awards.map((award, i) => (
                  <div key={i} className="d-flex align-items-start gap-2 mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', color: '#c8b898' }}>
                    <i className="fas fa-award text-gold mt-1" style={{ flexShrink: 0 }} />{award}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-8">
              <span className="section-subtitle">{member.role}</span>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>{member.name}</h2>
              <div className="gold-line" />
              <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', marginTop: '1.5rem', marginBottom: '2rem' }}>{member.bio}</p>
              <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.25rem' }}>Areas of Expertise</h5>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {member.skills.map((skill, i) => (
                  <span key={i} style={{ background: 'rgba(201,168,108,0.08)', border: '1px solid rgba(201,168,108,0.2)', color: 'var(--gold)', fontFamily: 'Poppins, sans-serif', fontSize: '0.78rem', padding: '0.4rem 1rem' }}>{skill}</span>
                ))}
              </div>
              <Link to="/team" className="btn-outline-gold me-3" data-testid="back-team-btn">All Team Members</Link>
              <Link to="/contact" className="btn-gold" data-testid="contact-team-btn">Get in Touch</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
