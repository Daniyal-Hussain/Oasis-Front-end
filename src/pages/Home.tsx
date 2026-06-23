import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const heroSlides = [
  {
     bg: '/images/image-1.jpg',
    subtitle: 'Welcome to Oasis BaseCamp Katpana',
    title: 'Experience \nNature <em>Luxury</em>',
    desc: 'Escape into the breathtaking beauty of Katpana Desert with luxury cabins, mountain views, and unforgettable adventures.',
  },
  {
    bg: '/images/image-2.jpg',
    subtitle: 'Welcome to Oasis BaseCamp Katpana',
    title: 'Your private \nNature <em>Luxury</em>',
    desc: 'Each suite is thoughtfully curated with bespoke furnishings, panoramic views, and personalized service for a truly immersive stay.',
  },
  
  {
    bg: '/images/image-3.jpg',
    subtitle: 'Exclusive Experiences',
    title: 'Moments That Last <em>Forever</em>',
    desc: 'From private beach access to world-class dining and Jeep Safari — every moment at Oasis BaseCamp Katpana is crafted with care.',
  },
];

const rooms = [
  { id: 1, name: 'Deluxe Rooms', price: 22000, img: '/public/images/image-7.jpg', beds: 1, baths: 1, size: '16 x 14' },
  { id: 2, name: 'Executive Class Rooms', price: 16000, img: '/public/images/image-6.jpg', beds: 1, baths: 1, size: '16 x 14' },
  { id: 3, name: 'Classic Superior Room', price: 14000, img: '/public/images/image-9.jpg', beds: 1, baths: 1, size: '16 x 14' },
];

const services = [
  { icon: 'fa-utensils', title: 'Fine Dining', desc: 'Michelin-starred culinary experiences with locally-sourced ingredients and world-class chefs.' },
  {
  icon: 'fa-hot-tub', title: 'Hot Pool', desc: 'Relax in our luxurious hot pool surrounded by breathtaking mountain views and a peaceful atmosphere.'},
  { icon: 'fa-swimming-pool', title: 'Infinity Pool', desc: 'Swim in our breathtaking infinity pool overlooking panoramic ocean vistas.' },
  { icon: 'fa-concierge-bell', title: 'Butler Service', desc: 'Dedicated 24-hour butler service tailored to your every desire and preference.' },
  {
  icon: 'fa-person-hiking',
  title: 'Walk Safari',
  desc: 'Explore the breathtaking landscapes of Katpana with guided walk safaris and unforgettable nature adventures.'
},
  { icon: 'fa-car', title: 'Airport Transfer', desc: 'Seamless private luxury car transfers to and from all major airports.' },
];

const testimonials = [
  { text: 'An extraordinary experience that exceeded every expectation. The attention to detail, impeccable service, and breathtaking views make Oasis a world unto itself.', author: 'Victoria Harrington', role: 'CEO, Harrington Group', rating: 5, img: '/public/opengraph.jpg' },
  { text: 'We celebrated our 10th anniversary here and it was pure magic. Every detail was perfect — from the rose-strewn bath to the private candlelit dinner on the terrace.', author: 'James & Claire Morrison', role: 'Honeymooners', rating: 5, img: '/public/image.png' },
  { text: 'Oasis BaseCamp Katpana is not simply a hotel — it is an art form. The architecture, cuisine, and hospitality all speak to a philosophy of uncompromising excellence.', author: 'Dr. Élise Fontaine', role: 'Travel Writer, Le Monde', rating: 5, img: '/public/images/image-9.jpg' },
];

const blogs = [
  { id: 1, title: 'The Art of Fine Dining at Oasis BaseCamp', date: 'May 05, 2025', category: 'Dining', img: '/public/image.png', excerpt: 'Explore the culinary philosophy that drives our Michelin-starred restaurant into global recognition.' },
  { id: 2, title: 'Top 3 Reasons to Visit Our Spa This Season', date: 'April 20, 2025', category: 'Wellness', img: '/public/images/image-6.jpg', excerpt: 'Discover our thrill cool desert jeep safari and the healing traditions from around the world.' },
  { id: 3, title: 'Planning the Perfect Romantic Getaway', date: 'April 08, 2025', category: 'Travel', img: '/public/opengraph.jpg', excerpt: 'From secluded villas to private beach dinners — craft your dream romantic escape with us.' },
];

const awards = [
  { name: 'Forbes Five-Star', year: '2024', icon: 'fa-star' },
  { name: 'Condé Nast Traveler', year: '2024', icon: 'fa-trophy' },
  { name: 'World Travel Awards', year: '2023', icon: 'fa-award' },
  { name: 'Michelin Guide', year: '2023', icon: 'fa-certificate' },
  { name: 'Leading Hotels', year: '2022', icon: 'fa-gem' },
];

// Animated counter hook
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = Date.now();
        const tick = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(value);
  return (
    <div className="col-md-3 stat-item" ref={ref}>
      <div className="stat-number">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero Slider */}
      <section className="hero-slider" data-testid="hero-slider">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          style={{ height: '100%' }}
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="hero-slide">
                <div className="hero-slide-bg" style={{ backgroundImage: `url('${slide.bg}')` }} />
                <div className="hero-overlay" />
                <div className="container">
                  <div className="hero-content" data-testid={`hero-slide-${i}`}>
                    <div className="hero-tagline hero-animate">{slide.subtitle}</div>
                    <h1 className="hero-title hero-animate-delay" dangerouslySetInnerHTML={{ __html: slide.title.replace('\n', '<br/>') }} />
                    <p className="hero-desc hero-animate-delay-2">{slide.desc}</p>
                    <div className="d-flex flex-wrap gap-3 hero-animate-delay-3">
                      <Link to="/rooms" className="btn-gold" data-testid={`hero-explore-${i}`}>Explore Rooms</Link>
                      <Link to="/about" className="btn-outline-gold" data-testid={`hero-discover-${i}`}>Discover More</Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Booking Bar */}
      <div className="booking-bar" data-testid="booking-bar">
        <div className="container">
          <div className="row g-3 align-items-end">
            <div className="col-lg-3 col-md-6">
              <label>Check In</label>
              <input type="date" className="form-control" data-testid="checkin-input" />
            </div>
            <div className="col-lg-3 col-md-6">
              <label>Check Out</label>
              <input type="date" className="form-control" data-testid="checkout-input" />
            </div>
            <div className="col-lg-2 col-md-4">
              <label>Guests</label>
              <select className="form-select" data-testid="guests-select">
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>2 Adults, 1 Child</option>
                <option>2 Adults, 2 Children</option>
              </select>
            </div>
            <div className="col-lg-2 col-md-4">
              <label>Room Type</label>
              <select className="form-select" data-testid="roomtype-select">
                <option>All Types</option>
                <option>Classic Room</option>
                <option>Deluxe Suite</option>
                <option>Presidential Villa</option>
              </select>
            </div>
            <div className="col-lg-2 col-md-4">
              <Link to="/booking" className="btn-gold w-100 text-center d-block" data-testid="check-availability-btn">Check Availability</Link>
            </div>
          </div>
        </div>
      </div>

      {/* About Teaser */}
      <section className="section-dark" data-testid="about-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5" data-aos="fade-right">
              <div className="position-relative">
                <img src="/public/images/image-4.jpg" alt="About Oasis BaseCamp" className="w-100" style={{ height: '420px', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: '-30px', right: '-30px', width: '200px', height: '200px', border: '1px solid var(--gold)', zIndex: 0 }} />
                <div style={{ position: 'absolute', bottom: '35px', right: '20px', background: '#0f0d0a', border: '1px solid rgba(201,168,108,0.3)', padding: '1.5rem', zIndex: 2 }} data-testid="about-award-badge">
                  <div style={{fontFamily: 'Playfair Display, serif', fontSize: '3rem', color: 'var(--gold)', lineHeight: 1 }}>5+</div>
                  <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', color: '#8a7a6a', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="col-lg-7" data-aos="fade-left" data-aos-delay="100">
              <span className="section-subtitle">About Us</span>
              <h2 className="section-title">Welcome to <em>Oasis BaseCamp Katpana</em><br /></h2>
              <div className="gold-line" />
              <p style={{ color: '#9a8a7a', lineHeight: '1.9', marginBottom: '1.5rem', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>
                Nestled amidst breathtaking natural beauty, Oasis BaseCamp Katpana has been the destination of choice for discerning travelers seeking an unmatched blend of luxury, privacy, and world-class service for over two decades.
              </p>
              <p style={{ color: '#9a8a7a', lineHeight: '1.9', marginBottom: '2rem', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem' }}>
                Our philosophy is simple: anticipate every desire before it is expressed. From the moment of arrival, every detail — curated, refined, and thoughtful — speaks to our commitment to an extraordinary guest experience.
              </p>
              <div className="row g-3 mb-4">
                {[
                  { icon: 'fa-leaf', text: 'Sustainable & Eco-Friendly' },
                  { icon: 'fa-gem', text: 'Exclusive Member Privileges' },
                  { icon: 'fa-headset', text: '24/7 Concierge Support' },
                ].map((item, i) => (
                  <div key={i} className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className={`fas ${item.icon} text-gold`} />
                      <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem', color: '#c8b898' }}>{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-gold" data-testid="about-discover-btn">Discover Our Story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats */}
      <div style={{ background: '#0a0806', borderTop: '1px solid rgba(201,168,108,0.1)', borderBottom: '1px solid rgba(201,168,108,0.1)' }} data-testid="stats-section">
        <div className="container">
          <div className="row g-0">
            <StatCounter value={6} suffix="+" label="Luxury Rooms & Suites" />
            <StatCounter value={98} suffix="%" label="Guest Satisfaction Rate" />
            <StatCounter value={5} suffix="+" label="Years of Excellence" />
          </div>
        </div>
      </div>

      {/* Featured Rooms */}
      <section className="section-dark-2" data-testid="rooms-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">Our Accommodations</span>
            <h2 className="section-title">Rooms & <em>Suites</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {rooms.map((room, i) => (
              <div key={room.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 100} data-testid={`room-card-${room.id}`}>
                <div className="room-card">
                  <div className="room-card-img">
                    <img src={room.img} alt={room.name} loading="lazy" />
                    <span className="room-card-badge">{room.category}</span>
                  </div>
                  <div className="room-card-body">
                    <div className="room-card-price">From <span>PKR {room.price}</span> / Night</div>
                    <h4 className="room-card-title">{room.name}</h4>
                    <ul className="room-card-features">
                      <li><i className="fas fa-bed" />{room.beds} {room.beds === 1 ? 'Bed' : 'Beds'}</li>
                      <li><i className="fas fa-bath" />{room.baths} {room.baths === 1 ? 'Bath' : 'Baths'}</li>
                      <li><i className="fas fa-ruler-combined" />{room.size}</li>
                    </ul>
                    <Link to={`/room-details/${room.id}`} className="btn-outline-gold" data-testid={`room-details-btn-${room.id}`}>View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/rooms" className="btn-gold" data-testid="view-all-rooms-btn">View All Rooms</Link>
          </div>
        </div>
      </section>

      {/* Awards Strip */}
      <div className="awards-strip" data-testid="awards-strip">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-auto me-4">
              <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)' }}>Recognized By</span>
            </div>
            {awards.map((award, i) => (
              <div key={i} className="col-auto" data-testid={`award-${i}`}>
                <div className="award-item">
                  <i className={`fas ${award.icon} award-icon`} />
                  <div>
                    <div className="award-name">{award.name}</div>
                    <div className="award-year">{award.year}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <section className="section-dark" data-testid="services-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">What We Offer</span>
            <h2 className="section-title">World-Class <em>Services</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {services.map((s, i) => (
              <div key={i} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 80} data-testid={`service-card-${i}`}>
                <div className="service-card">
                  <div className="service-icon"><i className={`fas ${s.icon}`} /></div>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video CTA */}
      <div className="video-cta-section" data-testid="video-cta">
        <div className="video-cta-overlay" />
        <video
          className="video-cta-bg"
          autoPlay
          muted
          loop
          playsInline
          poster="/public/images/image-4.jpg"
        >
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        </video>
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row justify-content-center text-center">
            <div className="col-lg-8" data-aos="zoom-in">
              <span className="section-subtitle">The Oasis Experience</span>
              <h2 className="section-title text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
                A World Apart,<br /> A Life <em>Remembered</em>
              </h2>
              <div className="gold-line centered" />
              <p style={{ color: 'rgba(255,255,255,0.72)', fontFamily: 'Poppins, sans-serif', fontSize: '0.95rem', lineHeight: '1.85', maxWidth: 560, margin: '1.5rem auto 2.5rem' }}>
                From sunrise yoga on the terrace to a private candlelit dinner on the beach — every moment at Oasis is designed to become a treasured memory.
              </p>
              <Link to="/gallery" className="btn-gold me-3" data-testid="video-gallery-btn">View Gallery</Link>
              <Link to="/facilities" className="btn-outline-gold" data-testid="video-facilities-btn">Explore Facilities</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Parallax CTA */}
      <div className="parallax-section" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80')" }} data-testid="parallax-cta">
        <div className="parallax-overlay" />
        <div className="container text-center">
          <span className="section-subtitle" data-aos="fade-up">Exclusive Offers</span>
          <h2 className="section-title text-white" data-aos="fade-up" data-aos-delay="100">Book Direct &amp; Save Up To <em>30%</em></h2>
          <div className="gold-line centered" data-aos="fade-up" data-aos-delay="150" />
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '550px', margin: '1.5rem auto 2.5rem', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.8' }} data-aos="fade-up" data-aos-delay="200">
            Enjoy exclusive member rates, complimentary breakfast, late checkout, and a welcome amenity when you book directly with Oasis.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap" data-aos="fade-up" data-aos-delay="250">
            <Link to="/booking" className="btn-gold" data-testid="cta-book-btn">Book Now</Link>
            <Link to="/offers" className="btn-outline-gold" data-testid="cta-offers-btn">View Offers</Link>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <section className="section-dark-2" data-testid="testimonials-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">Guest Reviews</span>
            <h2 className="section-title">What Our Guests <em>Say</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div key={i} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 100} data-testid={`testimonial-${i}`}>
                <div className="testimonial-card">
                  <div className="testimonial-quote">"</div>
                  <div className="testimonial-stars">
                    {Array.from({ length: t.rating }).map((_, j) => <i key={j} className="fas fa-star" />)}
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="d-flex align-items-center gap-3 mt-3">
                    <img src={t.img} alt={t.author} style={{ width: 48, height: 48, borderRadius: '50%', border: '2px solid var(--gold)' }} />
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

      {/* Instagram / Visual strip */}
      <div className="instagram-strip" data-testid="instagram-strip">
        <div className="insta-label">
          <i className="fab fa-instagram me-2" />
          <span>Follow @</span>Oasis Resort Skardu
        </div>
        {[
          '/public/images/image-4.jpg',
          '/public/images/image-2.jpg',
          '/public/images/image-4.jpg',
          '/public/images/image-5.jpg',
          '/public/images/image-6.jpg',
          '/public/images/image-9.jpg',
        ].map((img, i) => (
          <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="insta-item" data-testid={`insta-${i}`}>
            <img src={img} alt={`Instagram ${i}`} loading="lazy" />
            <div className="insta-hover"><i className="fab fa-instagram" /></div>
          </a>
        ))}
      </div>

      {/* Blog */}
      <section className="section-dark" data-testid="blog-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">Latest News</span>
            <h2 className="section-title">From Our <em>Journal</em></h2>
            <div className="gold-line centered" />
          </div>
          <div className="row g-4">
            {blogs.map((post, i) => (
              <div key={post.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 100} data-testid={`blog-card-${post.id}`}>
                <div className="blog-card">
                  <div className="blog-card-img">
                    <img src={post.img} alt={post.title} loading="lazy" />
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-meta">
                      <i className="fas fa-tag me-1" />{post.category}
                      <span className="mx-2">|</span>
                      <i className="far fa-calendar me-1" />{post.date}
                    </div>
                    <h5><Link to={`/blog-details/${post.id}`}>{post.title}</Link></h5>
                    <p style={{ color: '#7a6a5a', fontSize: '0.84rem', lineHeight: '1.8', marginBottom: '1.25rem' }}>{post.excerpt}</p>
                    <Link to={`/blog-details/${post.id}`} style={{ color: 'var(--gold)', fontSize: '0.78rem', fontFamily: 'Poppins, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
                      Read More <i className="fas fa-arrow-right ms-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/blog" className="btn-gold" data-testid="view-all-blog-btn">View All Articles</Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <div className="newsletter-section" data-testid="newsletter-section">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6" data-aos="fade-right">
              <span className="section-subtitle">Stay in the Loop</span>
              <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.75rem' }}>
                Subscribe to Exclusive <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Offers</em>
              </h3>
              <p style={{ color: '#7a6a5a', fontFamily: 'Poppins, sans-serif', fontSize: '0.87rem', lineHeight: '1.7', margin: 0 }}>
                Join our newsletter and receive early access to seasonal packages, member rates, and curated luxury travel inspiration.
              </p>
            </div>
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="100">
              <form className="newsletter-form" onSubmit={e => e.preventDefault()} data-testid="newsletter-form">
                <input type="email" placeholder="Enter your email address" required data-testid="newsletter-email" />
                <button type="submit" data-testid="newsletter-submit">Subscribe</button>
              </form>
              <p style={{ color: '#4a3a2a', fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', marginTop: '0.75rem' }}>
                <i className="fas fa-lock me-1" />No spam, unsubscribe anytime. Read our <a href="#" style={{ color: 'var(--gold)' }}>Privacy Policy</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
