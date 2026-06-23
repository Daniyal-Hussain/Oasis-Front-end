import { useState } from 'react';
import PageBanner from '../components/PageBanner';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageBanner
        title="Contact Us"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
        bgImage="/public/images/image-4.jpg"
      />
      <section className="section-dark" data-testid="contact-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <span className="section-subtitle">Get in Touch</span>
              <h2 className="section-title">We'd Love to <em>Hear</em> from You</h2>
              <div className="gold-line" />
              <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', margin: '1.5rem 0 2.5rem' }}>
                Our dedicated team is available around the clock to answer your inquiries, assist with reservations, and ensure your stay exceeds every expectation.
              </p>
              {[
                { icon: 'fa-map-marker-alt', title: 'Address', lines: ['Katpana Desert Skardu Gilgit Baltistan Pakistan'] },
                { icon: 'fa-phone', title: 'Phone', lines: ['+92 3554588258', '+92 3480004742'] },
                { icon: 'fa-envelope', title: 'Email', lines: ['dhmalik045@gmail.com'] },
                { icon: 'fa-clock', title: 'Hours', lines: ['Check-in: 2:00 PM', 'Check-out: 12:00 AM'] },
              ].map((info, i) => (
                <div key={i} className="amenity-item" data-testid={`contact-info-${i}`}>
                  <div className="amenity-icon"><i className={`fas ${info.icon}`} /></div>
                  <div>
                    <h6>{info.title}</h6>
                    {info.lines.map((line, j) => <p key={j} style={{ marginBottom: j === info.lines.length - 1 ? 0 : '0.1rem' }}>{line}</p>)}
                  </div>
                </div>
              ))}
            </div>
            <div className="col-lg-7">
              {sent ? (
                <div className="text-center py-5" data-testid="contact-success">
                  <i className="fas fa-paper-plane text-gold mb-3" style={{ fontSize: '3rem' }} />
                  <h4 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0' }}>Message Sent Successfully</h4>
                  <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>Thank you for reaching out. Our team will respond within 24 hours.</p>
                </div>
              ) : (
                <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.15)', padding: '3rem' }}>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '2rem' }}>Send Us a Message</h4>
                  <form className="form-luxury" onSubmit={handleSubmit} data-testid="contact-form">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label>Full Name</label>
                        <input type="text" className="form-control" placeholder="Your name" required data-testid="contact-name" />
                      </div>
                      <div className="col-md-6">
                        <label>Email</label>
                        <input type="email" className="form-control" placeholder="your@email.com" required data-testid="contact-email" />
                      </div>
                      <div className="col-md-6">
                        <label>Phone</label>
                        <input type="tel" className="form-control" placeholder="+1 (555) 000-0000" data-testid="contact-phone" />
                      </div>
                      <div className="col-md-6">
                        <label>Subject</label>
                        <select className="form-select" data-testid="contact-subject">
                          <option>Room Reservation</option>
                          <option>Event Inquiry</option>
                          <option>Dining Reservation</option>
                          <option>Spa Booking</option>
                          <option>General Inquiry</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label>Message</label>
                        <textarea className="form-control" rows={5} placeholder="Tell us how we can help you..." required data-testid="contact-message" />
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-gold" data-testid="contact-submit">Send Message</button>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Map placeholder */}
      <div style={{ height: '400px', background: '#0a0806', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: '1px solid rgba(201,168,108,0.1)' }} data-testid="map-section">
        <div className="text-center">
          <i className="fas fa-map-marked-alt text-gold mb-3" style={{ fontSize: '3rem' }} />
          <p style={{ color: '#5a4a3a', fontFamily: 'Poppins, sans-serif', fontSize: '0.85rem' }}>Oasis Resort Skardu, Gilgit Baltistan, Pakistan</p>
        </div>
      </div>
    </>
  );
}
