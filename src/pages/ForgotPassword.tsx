import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(rgba(15,13,10,0.85),rgba(15,13,10,0.85)) center/cover, href='/public/images/image-2.jpg' center/cover no-repeat` }}
      data-testid="forgot-password-page"
    >
      <div style={{ width: '100%', maxWidth: 480, padding: '0 1rem' }}>
        <div style={{ background: 'rgba(15,13,10,0.95)', border: '1px solid rgba(201,168,108,0.2)', padding: '3rem' }}>
          <div className="text-center mb-4">
            <Link to="/" className="nav-logo d-block mb-3" style={{ textDecoration: 'none' }}>Lux<span>orio</span></Link>
            <span className="section-subtitle" style={{ display: 'block', marginBottom: '0.5rem' }}>Account Recovery</span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: '1.8rem', marginBottom: 0 }}>Reset <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Password</em></h2>
          </div>
          <div className="gold-line centered mb-4" />
          {sent ? (
            <div className="text-center py-3" data-testid="reset-success">
              <i className="fas fa-envelope-open text-gold mb-3" style={{ fontSize: '3rem' }} />
              <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '0.75rem' }}>Email Sent</h5>
              <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', marginBottom: '1.5rem' }}>We've sent a password reset link to your email address. Please check your inbox and follow the instructions.</p>
              <Link to="/login" className="btn-outline-gold">Return to Login</Link>
            </div>
          ) : (
            <>
              <p style={{ color: '#8a7a6a', fontFamily: 'Poppins, sans-serif', fontSize: '0.87rem', lineHeight: '1.7', marginBottom: '1.5rem', textAlign: 'center' }}>
                Enter the email address associated with your account and we'll send you a link to reset your password.
              </p>
              <form className="form-luxury" onSubmit={e => { e.preventDefault(); setSent(true); }} data-testid="forgot-form">
                <div className="mb-4">
                  <label>Email Address</label>
                  <input type="email" className="form-control" placeholder="your@email.com" required data-testid="forgot-email" />
                </div>
                <button type="submit" className="btn-gold w-100" data-testid="forgot-submit">Send Reset Link</button>
                <div className="text-center mt-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', color: '#7a6a5a' }}>
                  <Link to="/login" style={{ color: 'var(--gold)', textDecoration: 'none' }}>
                    <i className="fas fa-arrow-left me-1" />Back to Login
                  </Link>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
