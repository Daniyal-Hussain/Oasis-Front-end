import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="footer" data-testid="footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="footer-logo mb-3">Oasis<span> BaseCamp</span></div>
            <p className="mb-4">
              The Oasis Resort Skardu  offering unparalleled elegance, world-class amenities, and unforgettable experiences since 2020.
            </p>
            <div className="social-links mb-4" data-testid="footer-social-links">
              <a href="#" data-testid="social-facebook"><i className="fab fa-facebook-f" /></a>
              {/* <a href="#" data-testid="social-twitter"><i className="fab fa-twitter" /></a> */}
              <a href="https://www.instagram.com/tournature.pk?igsh=aDNxZzNjZzV3ZGRq&ut-m_source=ig_contact_invite" data-testid="social-instagram"><i className="fab fa-instagram" /></a>
              {/* <a href="#" data-testid="social-linkedin"><i className="fab fa-linkedin-in" /></a> */}
              <a href="#" data-testid="social-youtube"><i className="fab fa-youtube" /></a>
              <a href="#" data-testid="social-tiktok"><i className="fab fa-tiktok" /></a>
            </div>
            {/* Footer newsletter */}
            <div data-testid="footer-newsletter">
              <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>Newsletter</div>
              {subscribed ? (
                <p style={{ color: 'var(--gold)', fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem' }}><i className="fas fa-check me-1" />Thank you for subscribing!</p>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setSubscribed(true); }} style={{ display: 'flex', gap: '0' }}>
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="Your email"
                    required
                    style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,108,0.2)', borderRight: 'none', color: '#e8d9c0', fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', padding: '0.6rem 0.9rem', outline: 'none' }}
                    data-testid="footer-newsletter-input"
                  />
                  <button type="submit" style={{ background: 'var(--gold)', border: 'none', color: '#0f0d0a', padding: '0.6rem 0.9rem', cursor: 'pointer', fontSize: '0.8rem' }} data-testid="footer-newsletter-submit">
                    <i className="fas fa-arrow-right" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="col-lg-2 col-md-4">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/rooms">Our Rooms</Link></li>
              <li><Link to="/facilities">Facilities</Link></li>
              <li><Link to="/restaurant">Restaurant</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/offers">Special Offers</Link></li>
              <li><Link to="/blog">Journal</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-4">
            <h5>Services</h5>
            <ul>
              <li><a href="#">Dining Hall</a></li>
              <li><a href="#">Pool</a></li>
              <li><a href="#">Airport Transfer</a></li>
              <li><a href="#">Concierge</a></li>
              <li><a href="#">Cozy Bonfire</a></li>
              <li><Link to="/services">All Services</Link></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-4">
            <h5>Contact Us</h5>
            <ul style={{ lineHeight: '2.4' }}>
              <li data-testid="footer-address">
                <i className="fas fa-map-marker-alt me-2 text-gold" />
                Oasis Resort Skardu, Gilgit Baltistan, Pakistan.
              </li>
              <li data-testid="footer-phone">
                <i className="fas fa-phone me-2 text-gold" />
                +92 3554588258
              </li>
              <li data-testid="footer-email">
                <i className="fas fa-envelope me-2 text-gold" />
                dhmalik045@gmail.com
              </li>
              <li>
                <i className="fas fa-clock me-2 text-gold" />
                Check-in: 2:00 PM | Check-out: 12:00 AM
              </li>
              <li>
                <i className="fas fa-concierge-bell me-2 text-gold" />
                Concierge: 24 hours daily
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0" style={{ color: '#3a2a1a', fontSize: '0.8rem' }}>
                &copy; {new Date().getFullYear()} Oasis BaseCamp Katpana. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <Link to="/privacy" className="me-3" style={{ fontSize: '0.8rem', color: '#3a2a1a' }}>Privacy Policy</Link>
              <Link to="/terms" style={{ fontSize: '0.8rem', color: '#3a2a1a' }}>Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
