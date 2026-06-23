import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Login() {
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    localStorage.setItem('isLoggedIn', 'true');
    setTimeout(() => {
      navigate(from, { replace: true });
    }, 1500);
  };

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(rgba(15,13,10,0.85),rgba(15,13,10,0.85)) center/cover, url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80') center/cover no-repeat` }}
      data-testid="login-page"
    >
      <div style={{ width: '100%', maxWidth: 480, padding: '0 1rem' }}>
        <div style={{ background: 'rgba(15,13,10,0.95)', border: '1px solid rgba(201,168,108,0.2)', padding: '3rem' }}>
          <div className="text-center mb-4">
            <Link to="/" className="nav-logo d-block mb-3" style={{ textDecoration: 'none' }}>Oas<span>is</span></Link>
            <span className="section-subtitle" style={{ display: 'block', marginBottom: '0.5rem' }}>Member Access</span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: '1.8rem', marginBottom: 0 }}>Welcome <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Back</em></h2>
          </div>
          <div className="gold-line centered mb-4" />
          {submitted ? (
            <div className="text-center py-3">
              <i className="fas fa-check-circle text-gold mb-3" style={{ fontSize: '3rem' }} />
              <p style={{ color: '#c8b898', fontFamily: 'Poppins, sans-serif' }}>Login successful! Redirecting...</p>
            </div>
          ) : (
            <form className="form-luxury" onSubmit={handleLogin} data-testid="login-form">
              <div className="mb-3">
                <label>Email Address</label>
                <input type="email" className="form-control" placeholder="your@email.com" required data-testid="login-email" />
              </div>
              <div className="mb-4">
                <label>Password</label>
                <input type="password" className="form-control" placeholder="••••••••" required data-testid="login-password" />
              </div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input type="checkbox" id="remember" style={{ accentColor: 'var(--gold)' }} data-testid="login-remember" />
                  <label htmlFor="remember" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', color: '#8a7a6a', textTransform: 'none', letterSpacing: 0, cursor: 'pointer', margin: 0 }}>Remember me</label>
                </div>
                <Link to="/forgot-password" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', color: 'var(--gold)', textDecoration: 'none' }}>Forgot Password?</Link>
              </div>
              <button type="submit" className="btn-gold w-100" data-testid="login-submit">Sign In</button>
              <div className="text-center mt-4" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', color: '#7a6a5a' }}>
                Don't have an account?{' '}
                <Link to="/sign-up" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Create Account</Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
