import { useState, useEffect } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      data-testid="back-to-top"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        width: 46,
        height: 46,
        background: 'var(--gold)',
        border: 'none',
        color: '#0f0d0a',
        fontSize: '1rem',
        cursor: 'pointer',
        zIndex: 998,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.35s ease, transform 0.35s ease',
        pointerEvents: visible ? 'all' : 'none',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
      }}
      aria-label="Back to top"
    >
      <i className="fas fa-chevron-up" />
    </button>
  );
}
