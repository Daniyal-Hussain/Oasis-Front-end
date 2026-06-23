export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/+923554588258"
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-btn"
      title="Chat on WhatsApp"
      style={{
        position: 'fixed',
        bottom: '5.5rem',
        right: '2rem',
        width: 46,
        height: 46,
        background: '#25d366',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: '1.3rem',
        textDecoration: 'none',
        zIndex: 998,
        boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(37,211,102,0.4)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.35)';
      }}
    >
      <i className="fab fa-whatsapp" />
    </a>
  );
}
