import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { allRooms } from '../lib/rooms';

const amenities = [
  { icon: 'fa-wifi', name: 'High-Speed WiFi' }, { icon: 'fa-tv', name: 'Smart TV' },
  { icon: 'fa-bath', name: 'Marble Bathroom' },
  { icon: 'fa-concierge-bell', name: '24h Room Service' }, { icon: 'fa-suitcase', name: 'In-Room Safe' },
];

export default function RoomDetails() {
  const { id } = useParams<{ id: string }>();
  const room = allRooms.find(r => r.id === Number(id)) || allRooms[0];

  return (
    <>
      <PageBanner
        title={room.name}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Rooms', path: '/rooms' }, { label: room.name }]}
        bgImage={room.img}
      />

      <section className="section-dark" data-testid="room-details-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <img src={room.img} alt={room.name} className="w-100 mb-3" style={{ height: '450px', objectFit: 'cover' }} data-testid="room-main-img" />
              <div className="row g-2 mb-4">
                {room.gallery.map((img, i) => (
                  <div key={i} className="col-4">
                    <img src={img} alt={`Gallery ${i}`} className="w-100" style={{ height: '140px', objectFit: 'cover', cursor: 'pointer' }} data-testid={`room-gallery-${i}`} />
                  </div>
                ))}
              </div>
              <span className="section-subtitle">Room Overview</span>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>{room.name}</h2>
              <div className="gold-line" />
              <p style={{ color: '#9a8a7a', lineHeight: '1.9', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', marginTop: '1.25rem' }}>{room.desc}</p>

              <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginTop: '2.5rem', marginBottom: '1.5rem' }}>Room Amenities</h5>
              <div className="row g-3">
                {amenities.map((a, i) => (
                  <div key={i} className="col-md-3 col-6">
                    <div className="d-flex align-items-center gap-2 p-2" style={{ border: '1px solid rgba(201,168,108,0.12)', background: '#1a1714' }}>
                      <i className={`fas ${a.icon} text-gold`} />
                      <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.8rem', color: '#c8b898' }}>{a.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4">
              <div style={{ position: 'sticky', top: '100px', background: '#1a1714', border: '1px solid rgba(201,168,108,0.2)', padding: '2rem' }}>
                <div className="room-card-price mb-1">Starting From <span>PKR {room.price}</span></div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.75rem', color: '#7a6a5a', marginBottom: '1.5rem' }}>Per Night</div>
                <div className="d-flex gap-3 mb-3 text-cream" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem' }}>
                  <span><i className="fas fa-bed text-gold me-1" />{room.beds} Bed</span>
                  <span><i className="fas fa-bath text-gold me-1" />{room.baths} Bath</span>
                  <span><i className="fas fa-ruler-combined text-gold me-1" />{room.size}</span>
                </div>
                <div className="gold-line" />
                <div className="form-luxury">
                  <div className="mb-3">
                    <label>Check In</label>
                    <input type="date" className="form-control" data-testid="details-checkin" />
                  </div>
                  <div className="mb-3">
                    <label>Check Out</label>
                    <input type="date" className="form-control" data-testid="details-checkout" />
                  </div>
                  <div className="mb-3">
                    <label>Guests</label>
                    <select className="form-select" data-testid="details-guests">
                      <option>1 Adult</option>
                      <option>2 Adults</option>
                      <option>2 Adults, 1 Child</option>
                    </select>
                  </div>
                  <Link to="/booking" state={{ roomId: room.id }} className="btn-gold w-100 d-block text-center" data-testid="details-book-btn">Book This Room</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
