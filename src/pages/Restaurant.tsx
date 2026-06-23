import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const venues = [
  { name: 'Étoile', type: 'Fine Dining', stars: '★★ Michelin', cuisine: 'French-Mediterranean', hours: '7:00 PM — 11:00 PM', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', desc: 'Our flagship restaurant where Executive Chef Marco Pellegrini crafts seasonally inspired menus blending French precision with Mediterranean warmth and subtle Asian accents.' },
  { name: 'Ember & Salt', type: 'Grill & Seafood', stars: '★ Michelin', cuisine: 'Wood-Fired & Coastal', hours: '6:30 PM — 11:30 PM', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80', desc: 'A primal dining experience centered on live-fire cooking: premium dry-aged meats, line-caught seafood, and seasonal vegetables roasted over specially selected hardwoods.' },
  { name: 'The Garden Terrace', type: 'All-Day Dining', stars: 'Recommended', cuisine: 'Plant-Forward', hours: '7:00 AM — 10:00 PM', img: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80', desc: 'Open-air dining surrounded by our fragrant herb garden. Lighter, plant-forward dishes with ingredients harvested from our own organic kitchen garden each morning.' },
  { name: 'Sky Lounge', type: 'Rooftop Bar', stars: 'World\'s Best', cuisine: 'Cocktails & Small Plates', hours: '4:00 PM — 2:00 AM', img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80', desc: 'On the 32nd floor, the Sky Lounge commands 360° views and a celebrated cocktail program featuring rare spirits, house-made infusions, and a rotating list of signature drinks.' },
];

const menuHighlights = [
  { course: 'Amuse-Bouche', dish: 'Truffle Gougères with Gruyère Foam', price: '—' },
  { course: 'Starter', dish: 'Hokkaido Scallop, Caviar, Champagne Beurre Blanc', price: '$48' },
  { course: 'Soup', dish: 'Black Truffle Velouté with Artichoke Crisp', price: '$36' },
  { course: 'Pasta', dish: 'Handmade Tajarin, 24-Month Parmigiano, White Truffle', price: '$68' },
  { course: 'Main', dish: 'A5 Wagyu Tenderloin, Foie Gras, Périgueux Sauce', price: '$145' },
  { course: 'Dessert', dish: 'Valrhona Chocolate Sphere, Passionfruit, Gold Leaf', price: '$38' },
];

export default function Restaurant() {
  return (
    <>
      <PageBanner
        title="Restaurant & Dining"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Restaurant' }]}
        bgImage="/public/images/image-5.jpg"
      />
      <section className="section-dark" data-testid="restaurant-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">Our Excellence</span>
            <h2 className="section-title">Dining at <em>Rafsal</em></h2>
            <div className="gold-line centered" />
          </div>
          {venues.map((venue, i) => (
            <div key={i} className={`row align-items-center g-5 mb-5 pb-5 ${i < venues.length - 1 ? 'border-bottom' : ''}`} style={{ borderColor: 'rgba(201,168,108,0.1)' }} data-testid={`venue-${i}`}>
              <div className={`col-lg-6 ${i % 2 !== 0 ? 'order-lg-2' : ''}`}>
                <img src={venue.img} alt={venue.name} className="w-100" style={{ height: '360px', objectFit: 'cover' }} />
              </div>
              <div className={`col-lg-6 ${i % 2 !== 0 ? 'order-lg-1' : ''}`}>
                <div className="d-flex align-items-center gap-3 mb-2">
                  <span className="section-subtitle" style={{ marginBottom: 0 }}>{venue.type}</span>
                  <span style={{ background: 'rgba(201,168,108,0.1)', border: '1px solid rgba(201,168,108,0.3)', color: 'var(--gold)', fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', padding: '0.2rem 0.6rem' }}>{venue.stars}</span>
                </div>
                <h3 className="section-title" style={{ fontSize: '1.8rem' }}>{venue.name}</h3>
                <div className="gold-line" />
                <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', margin: '1.25rem 0 1.5rem' }}>{venue.desc}</p>
                <div className="d-flex flex-wrap gap-4 mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', color: '#c8b898' }}>
                  <span><i className="fas fa-utensils text-gold me-2" />{venue.cuisine}</span>
                  <span><i className="fas fa-clock text-gold me-2" />{venue.hours}</span>
                </div>
                <Link to="/booking" className="btn-outline-gold mt-3 d-inline-block" data-testid={`reserve-venue-${i}`}>Reserve a Table</Link>
              </div>
            </div>
          ))}

          {/* Sample Menu */}
          <div className="row justify-content-center mt-3">
            <div className="col-lg-8">
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.15)', padding: '3rem' }}>
                <div className="text-center mb-4">
                  <span className="section-subtitle">Étoile Signature</span>
                  <h3 className="section-title" style={{ fontSize: '1.7rem' }}>Tasting Menu <em>Highlights</em></h3>
                  <div className="gold-line centered" />
                </div>
                {menuHighlights.map((item, i) => (
                  <div key={i} className="d-flex justify-content-between align-items-baseline py-3" style={{ borderBottom: '1px solid rgba(201,168,108,0.08)' }} data-testid={`menu-item-${i}`}>
                    <div>
                      <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{item.course}</div>
                      <div style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: '1rem' }}>{item.dish}</div>
                    </div>
                    <div style={{ fontFamily: 'Poppins, sans-serif', color: 'var(--gold)', fontWeight: 600, whiteSpace: 'nowrap', marginLeft: '1rem' }}>{item.price}</div>
                  </div>
                ))}
                <div className="text-center mt-4">
                  <Link to="/booking" className="btn-gold" data-testid="restaurant-reserve-btn">Reserve at Étoile</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
