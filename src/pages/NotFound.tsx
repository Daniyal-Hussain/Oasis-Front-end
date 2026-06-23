import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(rgba(15,13,10,0.88),rgba(15,13,10,0.88)) center/cover, url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=80') center/cover no-repeat`, textAlign: 'center', padding: '2rem' }}
      data-testid="not-found-page"
    >
      <div>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(6rem, 20vw, 12rem)', color: 'rgba(201,168,108,0.12)', lineHeight: 1, fontWeight: 700 }}>404</div>
        <div style={{ marginTop: '-2rem' }}>
          <span className="section-subtitle">Page Not Found</span>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1rem' }}>
            Lost in <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Luxury?</em>
          </h1>
          <div className="gold-line centered" />
          <p style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Poppins, sans-serif', fontSize: '0.95rem', lineHeight: '1.8', margin: '1.5rem auto 2.5rem', maxWidth: '500px' }}>
            It seems the page you're looking for has checked out. Let us guide you back to the finest experience on the web.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/" className="btn-gold" data-testid="404-home-btn">Back to Home</Link>
            <Link to="/contact" className="btn-outline-gold" data-testid="404-contact-btn">Contact Concierge</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
