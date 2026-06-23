import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Rooms', path: '/rooms', children: [
    { label: 'Room List', path: '/rooms' },
    { label: 'Room Details', path: '/room-details/1' },
  ]},
  { label: 'Facilities', path: '/facilities' },
  { label: 'Services', path: '/services', children: [
    { label: 'Services', path: '/services' },
    { label: 'Service Details', path: '/service-details/1' },
    { label: 'Services List', path: '/services-list' },
  ]},
  { label: 'Pages', path: '#', children: [
    { label: 'About Us', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Team', path: '/team' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Offers', path: '/offers' },
    { label: 'Restaurant', path: '/restaurant' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Coming Soon', path: '/coming-soon' },
    { label: '404 Page', path: '/404' },
  ]},
  { label: 'Blog', path: '/blog', children: [
    { label: 'Blog Grid', path: '/blog' },
    { label: 'Blog Standard', path: '/blog-standard' },
    { label: 'Blog Details', path: '/blog-details/1' },
  ]},
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdown(null);
  }, [location.pathname]);

  return (
    <>
      <nav
        data-testid="navbar"
        className={`navbar-luxury ${scrolled ? 'scrolled' : ''} ${!isHome ? 'solid' : ''}`}
      >
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <Link to="/" className="nav-logo" data-testid="nav-logo">
              Oas<span>is</span>
            </Link>

            <div className="d-none d-lg-flex align-items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.label} className="position-relative dropdown-wrapper"
                  onMouseEnter={() => link.children && setDropdown(link.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`nav-link-luxury ${location.pathname === link.path ? 'active' : ''}`}
                    data-testid={`nav-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                    {link.children && <i className="fas fa-chevron-down ms-1" style={{ fontSize: '0.55rem' }} />}
                  </Link>
                  {link.children && dropdown === link.label && (
                    <div className="position-absolute top-100 start-0" style={{
                      background: '#0f0d0a',
                      border: '1px solid rgba(201,168,108,0.2)',
                      minWidth: '200px',
                      zIndex: 999,
                      paddingTop: '0.5rem',
                      paddingBottom: '0.5rem',
                    }}>
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.path}
                          className="d-block px-4 py-2"
                          style={{
                            fontFamily: 'Poppins, sans-serif',
                            fontSize: '0.78rem',
                            color: location.pathname === child.path ? 'var(--gold)' : '#c8b898',
                            textDecoration: 'none',
                            letterSpacing: '0.05em',
                            transition: 'color 0.2s',
                            borderBottom: '1px solid rgba(255,255,255,0.04)',
                          }}
                          onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                          onMouseLeave={e => (e.currentTarget.style.color = location.pathname === child.path ? 'var(--gold)' : '#c8b898')}
                          data-testid={`subnav-link-${child.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/booking" className="btn-gold ms-3" data-testid="nav-booking-btn">
                Book Now
              </Link>
            </div>

            <button
              className="d-lg-none border-0 bg-transparent"
              style={{ color: 'var(--gold)', fontSize: '1.4rem' }}
              onClick={() => setMobileOpen(true)}
              data-testid="mobile-menu-toggle"
            >
              <i className="fas fa-bars" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        data-testid="mobile-overlay"
      />

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`} data-testid="mobile-menu">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <span className="nav-logo">Oasis<span> BaseCamp</span></span>
          <button
            className="border-0 bg-transparent"
            style={{ color: 'var(--gold)', fontSize: '1.3rem' }}
            onClick={() => setMobileOpen(false)}
            data-testid="mobile-menu-close"
          >
            <i className="fas fa-times" />
          </button>
        </div>
        <div className="gold-line" style={{ marginBottom: '1.5rem' }} />
        {navLinks.map(link => (
          <div key={link.label}>
            <Link
              to={link.path}
              className="d-block py-2"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.85rem',
                color: location.pathname === link.path ? 'var(--gold)' : '#c8b898',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(201,168,108,0.08)',
                letterSpacing: '0.08em',
              }}
              data-testid={`mobile-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
            {link.children && link.children.map(child => (
              <Link
                key={child.label}
                to={child.path}
                className="d-block py-1 ps-3"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.78rem',
                  color: '#8a7a6a',
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                }}
                data-testid={`mobile-subnav-${child.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                — {child.label}
              </Link>
            ))}
          </div>
        ))}
        <Link to="/booking" className="btn-gold d-block text-center mt-4" data-testid="mobile-booking-btn">
          Book Now
        </Link>
      </div>
    </>
  );
}
