import { useState } from 'react';
import PageBanner from '../components/PageBanner';

const allImages = [
  { id: 1, category: 'Rooms', img: '/public/images/image-1.jpg', tall: false },
  { id: 2, category: 'Dining', img: '/public/images/image-2.jpg', tall: true },
  { id: 3, category: 'Spa', img: '/public/images/image-3.jpg', tall: false },
  { id: 4, category: 'Pool', img: '/public/images/image-5.jpg', tall: true },
  { id: 5, category: 'Rooms', img: '/public/images/image-4.jpg', tall: false },
  { id: 6, category: 'Exterior', img: '/public/images/image-7.jpg', tall: false },
  { id: 7, category: 'Dining', img: '/public/images/image-9.jpg', tall: true },
  { id: 8, category: 'Pool', img: '/public/images/image-3.jpg', tall: false },
  { id: 9, category: 'Spa', img: '/public/images/image-7.jpg', tall: false },
  { id: 10, category: 'Exterior', img: '/public/images/image-6.jpg', tall: true },
  { id: 11, category: 'Rooms', img: '/public/images/image-1.jpg', tall: false },
  { id: 12, category: 'Dining', img: '/public/images/image-9.jpg', tall: false },
  { id: 13, category: 'Rooms', img: '/public/images/image-2.jpg', tall: true },
  { id: 14, category: 'Pool', img: '/public/images/image-5.jpg', tall: false },
  { id: 15, category: 'Exterior', img: '/public/image.png', tall: false },
];

const categories = ['All', 'Rooms', 'Dining', 'Spa', 'Pool', 'Exterior'];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = active === 'All' ? allImages : allImages.filter(i => i.category === active);

  const openLightbox = (img: string, idx: number) => {
    setLightbox(img);
    setLightboxIndex(idx);
  };
  const prev = () => {
    const newIdx = (lightboxIndex - 1 + filtered.length) % filtered.length;
    setLightboxIndex(newIdx);
    setLightbox(filtered[newIdx].img);
  };
  const next = () => {
    const newIdx = (lightboxIndex + 1) % filtered.length;
    setLightboxIndex(newIdx);
    setLightbox(filtered[newIdx].img);
  };

  return (
    <>
      <PageBanner
        title="Gallery"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Gallery' }]}
        bgImage="/public/images/image-4.jpg"
      />

      {/* Lightbox */}
      {lightbox && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.96)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          data-testid="lightbox"
        >
          <button onClick={prev} style={{ position: 'absolute', left: '1.5rem', background: 'none', border: '1px solid rgba(201,168,108,0.4)', color: 'var(--gold)', width: 50, height: 50, fontSize: '1.1rem', cursor: 'pointer', zIndex: 2 }} data-testid="lightbox-prev"><i className="fas fa-chevron-left" /></button>
          <img src={lightbox} alt="Gallery" style={{ maxWidth: '88vw', maxHeight: '88vh', objectFit: 'contain' }} onClick={e => e.stopPropagation()} />
          <button onClick={next} style={{ position: 'absolute', right: '1.5rem', background: 'none', border: '1px solid rgba(201,168,108,0.4)', color: 'var(--gold)', width: 50, height: 50, fontSize: '1.1rem', cursor: 'pointer', zIndex: 2 }} data-testid="lightbox-next"><i className="fas fa-chevron-right" /></button>
          <button
            onClick={() => setLightbox(null)}
            style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: '1px solid rgba(201,168,108,0.4)', color: 'var(--gold)', width: 46, height: 46, fontSize: '1.1rem', cursor: 'pointer' }}
            data-testid="lightbox-close"
          ><i className="fas fa-times" /></button>
          <div style={{ position: 'absolute', bottom: '1.5rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Poppins, sans-serif', fontSize: '0.8rem' }}>
            {lightboxIndex + 1} / {filtered.length}
          </div>
        </div>
      )}

      <section className="section-dark" data-testid="gallery-section">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-subtitle">Our Property</span>
            <h2 className="section-title">A Visual <em>Journey</em></h2>
            <div className="gold-line centered mb-4" />
            <div className="d-flex flex-wrap gap-2 justify-content-center" data-testid="gallery-filters">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={active === cat ? 'btn-gold' : 'btn-outline-gold'}
                  style={{ border: 'none', cursor: 'pointer', fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.5rem 1.25rem', transition: 'all 0.3s' }}
                  data-testid={`gallery-filter-${cat.toLowerCase()}`}
                >{cat}</button>
              ))}
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="gallery-masonry" data-testid="gallery-masonry">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className={`gallery-masonry-item ${item.tall ? 'tall' : ''}`}
                onClick={() => openLightbox(item.img, idx)}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                data-testid={`gallery-item-${item.id}`}
              >
                <img src={item.img} alt={item.category} loading="lazy" />
                <div className="gallery-overlay">
                  <i className="fas fa-expand-alt" />
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#fff', marginTop: '0.5rem' }}>{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
