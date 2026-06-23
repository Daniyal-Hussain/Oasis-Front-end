import { Link } from 'react-router-dom';

interface Crumb { label: string; path?: string; }

interface PageBannerProps {
  title: string;
  breadcrumbs: Crumb[];
  bgImage?: string;
}

export default function PageBanner({ title, breadcrumbs, bgImage }: PageBannerProps) {
  const bg = bgImage || '/public/images/image-1.jpg';
  return (
    <div
      className="page-banner"
      style={{ background: `linear-gradient(rgba(15,13,10,0.72),rgba(15,13,10,0.72)) center/cover, url('${bg}') center/cover no-repeat` }}
      data-testid="page-banner"
    >
      <div className="container text-center">
        <span className="section-subtitle" data-testid="banner-subtitle">Oasis Resort Skardu</span>
        <h1 className="mb-3" data-testid="banner-title">{title}</h1>
        <div className="gold-line centered mb-3" />
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center mb-0" style={{ background: 'none' }}>
            {breadcrumbs.map((crumb, i) => (
              <li
                key={i}
                className={`breadcrumb-item ${i === breadcrumbs.length - 1 ? 'active' : ''}`}
                data-testid={`breadcrumb-${i}`}
              >
                {crumb.path && i < breadcrumbs.length - 1 ? (
                  <Link to={crumb.path}>{crumb.label}</Link>
                ) : (
                  crumb.label
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
