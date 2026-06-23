import PageBanner from '../components/PageBanner';

const testimonials = [
  { text: 'An extraordinary experience that exceeded every expectation. The attention to detail, impeccable service, and breathtaking views make Oasis Resort a world unto itself.', author: 'Victoria Harrington', role: 'CEO, Harrington Group', rating: 5, img: 'https://randomuser.me/api/portraits/women/44.jpg', stay: 'Presidential Villa, June 2025' },
  { text: 'We celebrated our 10th anniversary here and it was pure magic. Every detail was perfect — from the rose-strewn bath to the private candlelit dinner on the terrace.', author: 'James & Claire Morrison', role: 'Anniversary Guests', rating: 5, img: 'https://randomuser.me/api/portraits/men/32.jpg', stay: 'Honeymoon Suite, May 2025' },
  { text: 'Oasis Resort is not simply a hotel — it is an art form. The architecture, cuisine, and hospitality speak to a philosophy of uncompromising excellence.', author: 'Dr. Élise Fontaine', role: 'Travel Writer, Le Monde', rating: 5, img: 'https://randomuser.me/api/portraits/women/65.jpg', stay: 'Deluxe Ocean Suite, April 2025' },
  { text: 'From the first greeting to the final farewell, every interaction conveyed genuine warmth and professionalism. Lucxorio has ruined every other hotel for me.', author: 'David Park', role: 'Tech Executive', rating: 5, img: 'https://randomuser.me/api/portraits/men/55.jpg', stay: 'Executive Suite, March 2025' },
  { text: 'The spa alone is worth the journey. I\'ve visited wellness centers across four continents and nothing comes close to the depth of expertise and tranquility here.', author: 'Isabelle Laurent', role: 'Wellness Author', rating: 5, img: 'https://randomuser.me/api/portraits/women/28.jpg', stay: 'Classic Superior Room, February 2025' },
  { text: 'We hosted our corporate retreat here and the team managed every detail flawlessly. The conference facilities, catering, and accommodation are second to none.', author: 'Robert Kessler', role: 'COO, Kessler Industries', rating: 5, img: 'https://randomuser.me/api/portraits/men/78.jpg', stay: 'Conference Package, January 2025' },
];

export default function Testimonials() {
  return (
    <>
      <PageBanner
        title="Testimonials"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Testimonials' }]}
        bgImage="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
      />
      <section className="section-dark" data-testid="testimonials-page-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-subtitle">Guest Stories</span>
            <h2 className="section-title">Voices of <em>Excellence</em></h2>
            <div className="gold-line centered" />
          </div>

          {/* Stats Row */}
          <div className="row g-0 mb-5" style={{ background: '#0a0806', border: '1px solid rgba(201,168,108,0.1)' }}>
            {[
              { number: '4.98', label: 'Average Rating', icon: 'fa-star' },
              { number: '12,000+', label: 'Guest Reviews', icon: 'fa-comments' },
              { number: '98%', label: 'Would Return', icon: 'fa-heart' },
              { number: '#1', label: 'Ranked in Region', icon: 'fa-trophy' },
            ].map((s, i) => (
              <div key={i} className="col-md-3 stat-item" data-testid={`testi-stat-${i}`}>
                <i className={`fas ${s.icon} text-gold mb-2`} style={{ fontSize: '1.5rem' }} />
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div key={i} className="col-lg-4 col-md-6" data-testid={`testimonial-card-${i}`}>
                <div className="testimonial-card h-100">
                  <div className="testimonial-stars">
                    {Array.from({ length: t.rating }).map((_, j) => <i key={j} className="fas fa-star" />)}
                  </div>
                  <div className="testimonial-quote">"</div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div style={{ color: 'var(--gold)', fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                    <i className="fas fa-hotel me-1" />{t.stay}
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <img src={t.img} alt={t.author} style={{ width: 52, height: 52, borderRadius: '50%', border: '2px solid var(--gold)' }} />
                    <div>
                      <div className="testimonial-author">{t.author}</div>
                      <div className="testimonial-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
