import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const faqs = [
  { q: 'What are your check-in and check-out times?', a: 'Standard check-in is at 2:00 PM and check-out is at 12  :00 AM. Early check-in from 12:00 PM and late check-out until 2:00 PM are available upon request, subject to availability. Guests booking our Signature or Prestige packages enjoy flexible timings as part of their inclusions.' },
  { q: 'Do you offer airport transfer services?', a: 'Yes, we offer luxury private transfer services in our fleet of Rolls-Royce, Bentley, and Mercedes S-Class vehicles. Transfers are complimentary for guests in our Prestige package and available at an additional cost for all other guests. Please contact our concierge at least 48 hours in advance to arrange your transfer.' },
  { q: 'Is breakfast included in the room rate?', a: 'Our Classic rooms include the option to add daily breakfast for an additional fee. Our Signature package includes daily breakfast for two guests, and our Prestige package includes full board (breakfast, lunch, and dinner) at any of our restaurants.' },
  { q: 'What is your cancellation policy?', a: 'Standard reservations may be cancelled free of charge up to 72 hours before arrival. Cancellations within 72 hours of arrival will incur a charge equal to the first night\'s rate. Early Bird and promotional rates are non-refundable. We recommend purchasing travel insurance for additional protection.' },
  { q: 'Are pets allowed at the hotel?', a: 'Oasis Resort warmly welcomes well-behaved pets up to 10kg in our Garden Rooms and selected suites. A daily pet fee of $75 applies. Please advise us of your pet\'s details at the time of booking so we can prepare a welcome amenity and designated pet-friendly areas.' },
  { q: 'Do you have facilities for guests with accessibility requirements?', a: 'Absolutely. We are committed to ensuring all guests enjoy an equally exceptional experience. We offer wheelchair-accessible rooms on every floor, roll-in showers, hearing loop systems, and trained staff ready to assist at any time. Please contact our reservations team to discuss your specific requirements.' },
  { q: 'Can you accommodate dietary restrictions?', a: 'Our culinary team can accommodate any dietary requirement, including vegan, vegetarian, gluten-free, nut-free, halal, and kosher dietary needs. Please notify us of your requirements at the time of booking so our chefs can prepare accordingly.' },
  { q: 'Is there parking available at the hotel?', a: 'Yes, we offer complimentary valet parking for all guests. Our secure underground parking facility accommodates standard and oversized vehicles. Electric vehicle charging stations are also available.' },
  { q: 'Can you arrange special celebrations or surprises?', a: 'Our concierge team specializes in crafting extraordinary celebration experiences. Whether you\'re planning a birthday, anniversary, proposal, or any other milestone, we can arrange bespoke room decorations, private dining, entertainment, and much more. Contact us well in advance to create something truly unforgettable.' },
  { q: 'What connectivity and business facilities do you offer?', a: 'All areas of the hotel are equipped with complimentary high-speed WiFi (up to 1 Gbps). Our business center offers printing, scanning, and secretarial services. We also have nine fully-equipped conference rooms and a grand ballroom, all managed by dedicated AV technicians and event coordinators.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <PageBanner
        title="FAQ"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'FAQ' }]}
        bgImage="/public/images/image-6.jpg"
      />
      <section className="section-dark" data-testid="faq-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center mb-5">
                <span className="section-subtitle">Got Questions?</span>
                <h2 className="section-title">Frequently Asked <em>Questions</em></h2>
                <div className="gold-line centered" />
              </div>
              {faqs.map((faq, i) => (
                <div key={i} className="faq-item" data-testid={`faq-${i}`}>
                  <div
                    className={`faq-question ${open === i ? 'open' : ''}`}
                    onClick={() => setOpen(open === i ? null : i)}
                    data-testid={`faq-question-${i}`}
                  >
                    <span>{faq.q}</span>
                    <i className={`fas fa-${open === i ? 'minus' : 'plus'} text-gold`} style={{ fontSize: '0.85rem', flexShrink: 0 }} />
                  </div>
                  {open === i && (
                    <div className="faq-answer" data-testid={`faq-answer-${i}`}>{faq.a}</div>
                  )}
                </div>
              ))}
              <div className="text-center mt-5" style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '2.5rem' }}>
                <i className="fas fa-headset text-gold mb-3" style={{ fontSize: '2.5rem' }} />
                <h4 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '0.75rem' }}>Still Have Questions?</h4>
                <p style={{ color: '#7a6a5a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Our concierge team is available 24/7 to assist with any inquiry.</p>
                <Link to="/contact" className="btn-gold" data-testid="faq-contact-btn">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
