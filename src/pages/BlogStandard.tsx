import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const posts = [
  { id: 1, title: 'The Art of Fine Dining at Oasis Resort Skardu', date: 'May 05, 2025', category: 'Dining', author: 'Marco Pellegrini', img: '/public/images/image-4.jpg', excerpt: 'Explore the culinary philosophy that drives our Michelin-starred restaurant into global recognition. Chef Marco Pellegrini shares the story behind the menu and his vision for the future of fine dining.' },
  { id: 2, title: 'Top 5 Reasons to Visit Our Jeep Safari on Katpana Cool Desert This Season', date: 'April 20, 2025', category: 'Wellness', author: 'Amara Osei', img: '/public/images/image-3.jpg', excerpt: 'With the changing season comes a refreshed spa menu drawing from ancient healing traditions. Discover our new rituals and why our wellness center was named the world\'s best resort spa.' },
  { id: 3, title: 'Planning the Perfect Romantic Getaway', date: 'April 08, 2025', category: 'Travel', author: 'Sophia Chen', img: '/public/images/image-7.jpg', excerpt: 'From the moment of arrival to the final  rewell, Lucxorio curates every detail of a romantic stay — private villa, candlelit dinner, sunset cruise, and all the moments in between.' },
];

export default function BlogStandard() {
  return (
    <>
      <PageBanner
        title="Blog Standard"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Blog', path: '/blog' }, { label: 'Standard' }]}
        bgImage="/public/images/image-7.jpg"
      />
      <section className="section-dark" data-testid="blog-standard-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              {posts.map(post => (
                <div key={post.id} className="mb-5" style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.1)' }} data-testid={`blog-standard-post-${post.id}`}>
                  <img src={post.img} alt={post.title} className="w-100" style={{ height: '340px', objectFit: 'cover' }} />
                  <div style={{ padding: '2rem' }}>
                    <div className="blog-meta mb-2">
                      <i className="fas fa-tag me-1" />{post.category}
                      <span className="mx-2">|</span>
                      <i className="far fa-calendar me-1" />{post.date}
                      <span className="mx-2">|</span>
                      <i className="fas fa-user me-1" />{post.author}
                    </div>
                    <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', fontSize: '1.5rem', marginBottom: '1rem', lineHeight: 1.3 }}>
                      <Link to={`/blog-details/${post.id}`} style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.3s' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                        onMouseLeave={e => (e.currentTarget.style.color = '#e8d9c0')}
                      >{post.title}</Link>
                    </h3>
                    <div className="gold-line" />
                    <p style={{ color: '#9a8a7a', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', lineHeight: '1.9', margin: '1.25rem 0 1.5rem' }}>{post.excerpt}</p>
                    <Link to={`/blog-details/${post.id}`} className="btn-outline-gold" data-testid={`standard-read-${post.id}`}>Read Full Article</Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-lg-4">
              <div style={{ background: '#1a1714', border: '1px solid rgba(201,168,108,0.12)', padding: '2rem', position: 'sticky', top: '100px' }}>
                <h5 style={{ fontFamily: 'Playfair Display, serif', color: '#e8d9c0', marginBottom: '1.25rem' }}>Explore Topics</h5>
                {['Dining', 'Wellness', 'Travel', 'Rooms', 'Sustainability', 'Lifestyle'].map(cat => (
                  <Link key={cat} to="/blog" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)', textDecoration: 'none' }}>
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.84rem', color: '#c8b898' }}><i className="fas fa-angle-right text-gold me-2" />{cat}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
