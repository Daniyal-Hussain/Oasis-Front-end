import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const facilities = [
  { icon: 'fa-swimming-pool', title: 'Infinity Pool', desc: 'Our stunning 50-meter infinity pool overlooks the ocean horizon, offering a seamless blend of water and sky. Poolside butler service and daybeds are available for an elevated experience.', img: '/public/images/image-7.jpg' },
  { icon: 'fa-car', title: 'Desert Jeep Safari', desc: 'Our 2,000 sq. meter spa sanctuary offers over 60 treatments sourced from healing traditions around the world. Private couples suites, a thermal circuit, and meditation gardens await.', img: '/public/images/image-5.jpg' },
  { icon: 'fa-utensils', title: 'Fine Dining Restaurants', desc: 'Three distinct dining concepts — each Michelin-starred — take you on a culinary journey across continents. Private dining rooms and chef\'s table experiences are available upon request.', img: '/public/images/image-6.jpg' },
  { icon: 'fa-swimming-pool', title: 'Hot Pool', desc: 'A fully-equipped state-of-the-art fitness center featuring the latest Technogym equipment, personal trainers, yoga and pilates studios, and a hydrotherapy suite.', img: '/public/image.png' },
  { icon: 'fa-briefcase', title: 'Business & Conference', desc: 'Nine fully-equipped conference rooms and a 500-seat grand ballroom with dedicated AV technicians, event planners, and catering teams to ensure flawless events.', img: '/public/images/image-7.jpg' },
  { icon: 'fa-cocktail', title: 'Bonfire', desc: 'The exclusive Sky Lounge on the 32nd floor offers a curated menu of rare spirits, handcrafted cocktails, and a sunset that simply must be seen to be believed.', img: '/public/images/washroom-1.jpg' },
];

export default function Facilities() {
  return (
    <>
      <PageBanner
        title="Facilities"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Facilities' }]}
        bgImage="/public/images/image-3.jpg"
      />
      <section className="section-dark" data-testid="facilities-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">World-Class</span>
            <h2 className="section-title">Our <em>Facilities</em></h2>
            <div className="gold-line centered" />
          </div>
          {facilities.map((f, i) => (
            <div key={i} className={`row align-items-center g-5 mb-5 pb-5 ${i < facilities.length - 1 ? 'border-bottom' : ''}`} style={{ borderColor: 'rgba(201,168,108,0.1)' }} data-testid={`facility-${i}`}>
              <div className={`col-lg-6 ${i % 2 !== 0 ? 'order-lg-2' : ''}`}>
                <img src={f.img} alt={f.title} className="w-100" style={{ height: '380px', objectFit: 'cover' }} />
              </div>
              <div className={`col-lg-6 ${i % 2 !== 0 ? 'order-lg-1' : ''}`}>
                <div style={{ width: 60, height: 60, background: 'rgba(201,168,108,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <i className={`fas ${f.icon} text-gold`} style={{ fontSize: '1.5rem' }} />
                </div>
                <h3 className="section-title" style={{ fontSize: '1.8rem' }}>{f.title}</h3>
                <div className="gold-line" />
                <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', margin: '1.25rem 0 2rem' }}>{f.desc}</p>
                <Link to="/booking" className="btn-outline-gold" data-testid={`facility-book-${i}`}>Reserve Experience</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
