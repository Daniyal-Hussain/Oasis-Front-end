import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const posts = [
  { id: 1, title: 'The Art of Fine Dining at Oasis Resort Katpana', date: 'May 05, 2026', category: 'Dining', author: 'Marco Pellegrini', img: '/public/images/image-1.jpg', excerpt: 'Explore the culinary philosophy that drives our Michelin-starred restaurant into global recognition.' },
  { id: 2, title: 'Top 5 Reasons to Visit Katpana Cool Desert Jeep Safari This Season', date: 'April 20, 2026', category: 'Wellness', author: 'Amara Osei', img: '/public/images/image-3.jpg', excerpt: 'Discover our seasonal spa menu and the healing traditions that inspire our world-class treatments.' },
  { id: 3, title: 'Planning the Perfect Romantic Getaway', date: 'April 08, 2025', category: 'Travel', author: 'Sophia Chen', img: '/public/images/image-6.jpg', excerpt: 'From secluded villas to private beach dinners — craft your dream romantic escape at Oasis BaseCamp Katpana.' },
  { id: 4, title: 'Inside the Presidential Villa: A Private Tour', date: 'March 22, 2025', category: 'Rooms', author: 'Étienne Beaumont', img: '/public/images/image-2.jpg', excerpt: 'Step inside our most exclusive accommodation — 250 square meters of bespoke luxury.' },
  { id: 5, title: 'Sustainable Luxury: Our Green Commitment', date: 'March 10, 2025', category: 'Sustainability', author: 'Sophia Chen', img: '/public/images/image-9.jpg', excerpt: 'Discover how Oasis BaseCamp Katpana is leading the way in eco-conscious luxury hospitality.' },
  { id: 6, title: 'The Rooftop Bar: Drinks Above the Clouds', date: 'February 28, 2025', category: 'Lifestyle', author: 'Marco Pellegrini', img: '/public/images/image-3.jpg', excerpt: 'Our Sky Lounge has been named one of the world\'s best rooftop bars — and we couldn\'t agree more.' },
];

const categories = ['All', 'Dining', 'Wellness', 'Travel', 'Rooms', 'Sustainability', 'Lifestyle'];

export default function Blog() {
  return (
    <>
      <PageBanner
        title="Our Journal"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Blog' }]}
        bgImage="/public/images/image-2.jpg"
      />
      <section className="section-dark" data-testid="blog-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="row g-4">
                {posts.map(post => (
                  <div key={post.id} className="col-md-6" data-testid={`blog-post-${post.id}`}>
                    <div className="blog-card h-100">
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
                        <div className="d-flex align-items-center justify-content-between">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <i className="fas fa-user text-gold" style={{ fontSize: '0.75rem' }} />
                            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.78rem', color: '#7a6a5a' }}>{post.author}</span>
                          </div>
                          <Link to={`/blog-details/${post.id}`} style={{ color: 'var(--gold)', fontSize: '0.75rem', fontFamily: 'Poppins, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }} data-testid={`blog-read-${post.id}`}>
                            Read More <i className="fas fa-arrow-right ms-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '2rem', marginBottom: '1.5rem' }}>
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(201,168,108,0.12)' }}>Search</h5>
                <div style={{ position: 'relative' }}>
                  <input type="text" className="form-control form-luxury" placeholder="Search articles..." data-testid="blog-search" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,108,0.2)', borderRadius: 0, color: '#e8d9c0', fontFamily: 'Poppins, sans-serif', fontSize: '0.87rem', padding: '0.85rem 1.1rem', paddingRight: '3rem' }} />
                  <i className="fas fa-search text-gold" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                </div>
              </div>

              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '2rem', marginBottom: '1.5rem' }}>
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(201,168,108,0.12)' }}>Categories</h5>
                {categories.filter(c => c !== 'All').map(cat => (
                  <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer' }}>
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', color: '#c8b898' }}><i className="fas fa-angle-right text-gold me-2" />{cat}</span>
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.78rem', color: 'var(--gold)' }}>{posts.filter(p => p.category === cat).length}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '2rem' }}>
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(201,168,108,0.12)' }}>Recent Posts</h5>
                {posts.slice(0, 3).map(post => (
                  <div key={post.id} className="d-flex gap-3 mb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '1rem' }}>
                    <img src={post.img} alt={post.title} style={{ width: 70, height: 60, objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <Link to={`/blog-details/${post.id}`} style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.9rem', color: '#e8d9c0', textDecoration: 'none', lineHeight: '1.3', display: 'block', marginBottom: '0.25rem' }}>{post.title}</Link>
                      <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', color: 'var(--gold)' }}>{post.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
