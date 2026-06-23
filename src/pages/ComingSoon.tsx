import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function useCountdown(target: Date) {
  const [diff, setDiff] = useState(0);
  useEffect(() => {
    const update = () => setDiff(Math.max(0, target.getTime() - Date.now()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [target]);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return { days, hours, mins, secs };
}

export default function ComingSoon() {
  const target = new Date('2025-09-01T00:00:00');
  const { days, hours, mins, secs } = useCountdown(target);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(rgba(15,13,10,0.82),rgba(15,13,10,0.82)) center/cover, url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1800&q=80') center/cover no-repeat`, textAlign: 'center', padding: '2rem' }}
      data-testid="coming-soon-page"
    >
      <div style={{ maxWidth: 700 }}>
        <div className="nav-logo mb-4" style={{ fontSize: '2rem' }}>Oasis Base<span style={{ color: '#e8d9c0' }}>Camp Katpana</span></div>
        <span className="section-subtitle" >New Experience</span>
        <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: 'clamp(2.5rem, 6vw, 4rem)', lineHeight: 1.1, margin: '1rem 0 0.5rem' }}>
          Something <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Extraordinary</em>
        </h1>
        <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.2rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>Is Coming Soon</h2>
        <div className="gold-line centered" />
        <p style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Poppins, sans-serif', fontSize: '0.95rem', lineHeight: '1.8', margin: '1.5rem 0 3rem' }}>
          We're crafting something beyond imagination. A new wing, a new experience — exclusively for those who expect the extraordinary. Be the first to know.
        </p>

        {/* Countdown */}
        <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap" data-testid="countdown">
          {[
            { value: days, label: 'Days' },
            { value: hours, label: 'Hours' },
            { value: mins, label: 'Minutes' },
            { value: secs, label: 'Seconds' },
          ].map((unit, i) => (
            <div key={i} style={{ background: 'rgba(15,13,10,0.8)', border: '1px solid rgba(201,168,108,0.3)', padding: '1.5rem 2rem', minWidth: '100px' }} data-testid={`countdown-${unit.label.toLowerCase()}`}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: 'var(--gold)', lineHeight: 1, fontWeight: 700 }}>{String(unit.value).padStart(2, '0')}</div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.65rem', color: '#8a7a6a', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '0.4rem' }}>{unit.label}</div>
            </div>
          ))}
        </div>

        {/* Subscribe */}
        {subscribed ? (
          <div data-testid="subscribe-success" style={{ color: 'var(--gold)', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>
            <i className="fas fa-check-circle me-2" />Thank you! We'll notify you when we launch.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', maxWidth: '440px', margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }} data-testid="subscribe-form">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              style={{ flex: 1, minWidth: '240px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(201,168,108,0.3)', color: '#e8d9c0', fontFamily: 'Poppins, sans-serif', fontSize: '0.87rem', padding: '0.85rem 1.1rem', outline: 'none' }}
              data-testid="subscribe-email"
            />
            <button type="submit" className="btn-gold" data-testid="subscribe-submit">Notify Me</button>
          </form>
        )}

        <div className="social-links mt-4 d-flex justify-content-center">
          {['facebook-f', 'tiktok', 'instagram','youtube'].map(net => (
            <a key={net} href="#"><i className={`fab fa-${net}`} /></a>
          ))}
        </div>
        <div className="mt-4">
          <Link to="/" style={{ color: 'rgba(201,168,108,0.6)', fontFamily: 'Poppins, sans-serif', fontSize: '0.8rem', textDecoration: 'none' }}>
            <i className="fas fa-arrow-left me-1" />Back to Main Site
          </Link>
        </div>
      </div>
    </div>
  );
}
