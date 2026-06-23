import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

import { allRooms } from '../lib/rooms';

const categories = ['All', 'Classic', 'Deluxe', 'Suite', 'Villa'];

export default function Rooms() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? allRooms : allRooms.filter(r => r.category === active);

  return (
    <>
      <PageBanner
        title="Rooms & Suites"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Rooms & Suites' }]}
        bgImage="/public/images/image-3.jpg"
      />

      <section className="section-dark" data-testid="rooms-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">Our Accommodations</span>
            <h2 className="section-title">Rooms & <em>Suites</em></h2>
            <div className="gold-line centered mb-4" />
            <div className="d-flex flex-wrap gap-2 justify-content-center" data-testid="room-filters">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={active === cat ? 'btn-gold' : 'btn-outline-gold'}
                  style={{ border: 'none', cursor: 'pointer', fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.6rem 1.5rem', transition: 'all 0.3s' }}
                  data-testid={`filter-${cat.toLowerCase()}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filtered.map((room, i) => (
              <div key={room.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={(i % 3) * 80} data-testid={`room-card-${room.id}`}>
                <div className="room-card">
                  <div className="room-card-img">
                    <img src={room.img} alt={room.name} loading="lazy" />
                    <span className="room-card-badge">{room.category}</span>
                  </div>
                  <div className="room-card-body">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <div className="room-card-price">From <span>PKR {room.price}</span> / Night</div>
                      <div style={{ color: 'var(--gold)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <i className="fas fa-star" /> {room.rating}
                      </div>
                    </div>
                    <h4 className="room-card-title">{room.name}</h4>
                    <ul className="room-card-features">
                      <li><i className="fas fa-bed" />{room.beds} Bed</li>
                      <li><i className="fas fa-bath" />{room.baths} Bath</li>
                      <li><i className="fas fa-ruler-combined" />{room.size}</li>
                      <li><i className="fas fa-users" />{room.guests} Guests</li>
                    </ul>
                    <div className="d-flex gap-2">
                      <Link to={`/room-details/${room.id}`} className="btn-outline-gold" data-testid={`room-details-${room.id}`}>Details</Link>
                      <Link to="/booking" className="btn-gold" data-testid={`room-book-${room.id}`}>Book</Link>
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
