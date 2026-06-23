import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SignUp() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(rgba(15,13,10,0.85),rgba(15,13,10,0.85)) center/cover, url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80') center/cover no-repeat`, padding: '6rem 1rem' }}
      data-testid="signup-page"
    >
      <div style={{ width: '100%', maxWidth: 560 }}>
        <div style={{ background: 'rgba(15,13,10,0.95)', border: '1px solid rgba(201,168,108,0.2)', padding: '3rem' }}>
          <div className="text-center mb-4">
            <Link to="/" className="nav-logo d-block mb-3" style={{ textDecoration: 'none' }}>Lux<span>orio</span></Link>
            <span className="section-subtitle" style={{ display: 'block', marginBottom: '0.5rem' }}>Join the Family</span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: '1.8rem', marginBottom: 0 }}>Create <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Account</em></h2>
          </div>
          <div className="gold-line centered mb-4" />
          {submitted ? (
            <div className="text-center py-3">
              <i className="fas fa-gem text-gold mb-3" style={{ fontSize: '3rem' }} />
              <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '0.75rem' }}>Welcome to Lucxorio</h5>
              <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>Your account has been created. A confirmation email is on its way.</p>
              <Link to="/login" className="btn-gold d-inline-block mt-3">Sign In Now</Link>
            </div>
          ) : (
            <form className="form-luxury" onSubmit={e => { e.preventDefault(); setSubmitted(true); }} data-testid="signup-form">
              <div className="row g-3">
                <div className="col-md-6">
                  <label>First Name</label>
                  <input type="text" className="form-control" placeholder="First name" required data-testid="signup-firstname" />
                </div>
                <div className="col-md-6">
                  <label>Last Name</label>
                  <input type="text" className="form-control" placeholder="Last name" required data-testid="signup-lastname" />
                </div>
                <div className="col-12">
                  <label>Email Address</label>
                  <input type="email" className="form-control" placeholder="your@email.com" required data-testid="signup-email" />
                </div>
                <div className="col-md-6">
                  <label>Password</label>
                  <input type="password" className="form-control" placeholder="Min. 8 characters" required data-testid="signup-password" />
                </div>
                <div className="col-md-6">
                  <label>Confirm Password</label>
                  <input type="password" className="form-control" placeholder="Repeat password" required data-testid="signup-confirm-password" />
                </div>
                <div className="col-12">
                  <label>Phone Number</label>
                  <input type="tel" className="form-control" placeholder="+1 (555) 000-0000" data-testid="signup-phone" />
                </div>
                <div className="col-12">
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <input type="checkbox" id="terms" required style={{ accentColor: 'var(--gold)', marginTop: '0.2rem' }} data-testid="signup-terms" />
                    <label htmlFor="terms" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', color: '#8a7a6a', textTransform: 'none', letterSpacing: 0, cursor: 'pointer', margin: 0, lineHeight: '1.5' }}>
                      I agree to the <Link to="/terms" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Terms of Service</Link> and <Link to="/privacy" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Privacy Policy</Link>
                    </label>
                  </div>
                </div>
                <div className="col-12 mt-2">
                  <button type="submit" className="btn-gold w-100" data-testid="signup-submit">Create My Account</button>
                </div>
              </div>
              <div className="text-center mt-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', color: '#7a6a5a' }}>
                Already have an account?{' '}
                <Link to="/login" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Sign In</Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
