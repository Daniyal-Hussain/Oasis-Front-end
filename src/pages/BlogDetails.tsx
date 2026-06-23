import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const posts: Record<string, { title: string; date: string; author: string; category: string; img: string; content: string[] }> = {
  '1': {
    title: 'The Art of Fine Dining at Oasis Resort Skardu',
    date: 'May 05, 2025', author: 'Malik', category: 'Dining',
    img: '/public/images/image-4.jpg',
    content: [
      'At Oasis Resort Skardu, dining is not merely a meal — it is a carefully choreographed performance that engages all the senses. Our culinary philosophy, shaped by Executive Chef Marco Pellegrini and his brigade of internationally trained chefs, centers on the celebration of the finest seasonal ingredients sourced from our partner farms, fisheries, and artisan producers.',
      'Each of our three dining venues offers a distinctly different experience. Étoile, our flagship fine-dining restaurant, holds two Michelin stars and specializes in contemporary French-Mediterranean cuisine with bold Asian influences. The menu changes with the seasons to reflect the best available produce — and with it, the narrative of the meal itself evolves.',
      'Our second restaurant, Ember & Salt, takes a more primal approach: wood-fired cooking techniques applied to premium aged meats, line-caught seafood, and foraged vegetables, served in a warm, intimate setting. The third venue, The Garden Terrace, offers all-day dining in an open-air setting surrounded by our fragrant herb gardens, with a focus on lighter, plant-forward cuisine.',
      'For those seeking an entirely personal culinary encounter, our Chef\'s Table experience places you in the heart of the kitchen for a multi-course dinner created in real time by Chef Marco. Each dish is explained, paired, and adapted to your preferences — a masterclass in gastronomy and a memory that lasts far beyond the final course.',
    ],
  },
};

export default function BlogDetails() {
  const { id } = useParams<{ id: string }>();
  const post = posts[id || '1'] || posts['1'];

  return (
    <>
      <PageBanner
        title="Blog Details"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Blog', path: '/blog' }, { label: post.title }]}
        bgImage={post.img}
      />
      <section className="section-dark" data-testid="blog-details-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <img src={post.img} alt={post.title} className="w-100 mb-4" style={{ height: '420px', objectFit: 'cover' }} data-testid="blog-hero-img" />
              <div className="blog-meta mb-3" data-testid="blog-detail-meta">
                <i className="fas fa-tag me-1" />{post.category}
                <span className="mx-2">|</span>
                <i className="far fa-calendar me-1" />{post.date}
                <span className="mx-2">|</span>
                <i className="fas fa-user me-1" />{post.author}
              </div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '1rem', lineHeight: 1.3 }}>{post.title}</h2>
              <div className="gold-line mb-4" />
              {post.content.map((para, i) => (
                <p key={i} style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', marginBottom: '1.25rem' }} data-testid={`blog-para-${i}`}>{para}</p>
              ))}
              <div style={{ borderTop: '1px solid rgba(201,168,108,0.12)', marginTop: '2.5rem', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.75rem', color: '#7a6a5a', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Share:</span>
                {['facebook', 'tiktok', 'instagram', 'youtube'].map(net => (
                  <a key={net} href="#" style={{ width: 34, height: 34, border: '1px solid rgba(201,168,108,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', textDecoration: 'none', fontSize: '0.8rem' }}>
                    <i className={`fab fa-${net}`} />
                  </a>
                ))}
              </div>
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '2rem', marginTop: '3rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }} data-testid="author-box">
                <img src="/public/image.png" alt={post.author} style={{ width: 70, height: 70, borderRadius: '50%', border: '2px solid var(--gold)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: '1.1rem', marginBottom: '0.25rem' }}>{post.author}</div>
                  <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Executive Chef</div>
                  <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.85rem', color: '#7a6a5a', margin: 0, lineHeight: '1.7' }}>Malik-starred chef with over 10 years of experience spanning at different part of Pakistan, now leading the culinary vision at Oasis BaseCamp Katpana Hotel & Resort.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '2rem', marginBottom: '1.5rem' }}>
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(201,168,108,0.12)' }}>Tags</h5>
                <div className="d-flex flex-wrap gap-2">
                  {['Dining', 'Chef', 'Luxury', 'Michelin', 'Food', 'Experience'].map(tag => (
                    <span key={tag} style={{ background: 'rgba(201,168,108,0.08)', border: '1px solid rgba(201,168,108,0.2)', color: 'var(--gold)', fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', padding: '0.3rem 0.75rem', cursor: 'pointer' }}>{tag}</span>
                  ))}
                </div>
              </div>
              <div style={{ background: 'rgba(201,168,108,0.06)', border: '1px solid rgba(201,168,108,0.2)', padding: '2rem', textAlign: 'center' }}>
                <i className="fas fa-bed text-gold mb-3" style={{ fontSize: '2rem' }} />
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '0.75rem' }}>Book Your Stay</h5>
                <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', color: '#7a6a5a', marginBottom: '1.5rem' }}>Experience everything you've read about firsthand.</p>
                <Link to="/booking" className="btn-gold d-block" data-testid="blog-detail-book-btn">Reserve Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
