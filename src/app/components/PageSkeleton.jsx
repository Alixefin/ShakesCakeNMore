'use client';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function PageSkeleton() {
  const settings = useQuery(api.settings.get);
  const logoSrc = settings?.logoUrl || '/default-logo.svg';

  return (
    <div className="skeleton-page">
      {/* Hero Skeleton Block */}
      <div className="skeleton-hero">
        <div className="skeleton-pulse skeleton-logo-wrapper">
          <img src={logoSrc} alt="Loading" className="pulsing-logo" />
        </div>
        <div className="skeleton-pulse skeleton-title" />
        <div className="skeleton-pulse skeleton-subtitle" />
      </div>

      <div className="container" style={{ marginTop: 'var(--space-3xl)' }}>
        <div className="skeleton-pulse skeleton-filters" />
        <div className="product-grid" style={{ marginTop: 'var(--space-xl)' }}>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="product-card skeleton-card">
              <div className="skeleton-pulse" style={{ height: 200, borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }} />
              <div style={{ padding: 16 }}>
                <div className="skeleton-pulse" style={{ height: 24, width: '70%', marginBottom: 12, borderRadius: 4 }} />
                <div className="skeleton-pulse" style={{ height: 16, width: '100%', marginBottom: 8, borderRadius: 4 }} />
                <div className="skeleton-pulse" style={{ height: 16, width: '40%', marginBottom: 16, borderRadius: 4 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div className="skeleton-pulse" style={{ height: 20, width: '30%', borderRadius: 4 }} />
                  <div className="skeleton-pulse" style={{ height: 32, width: 80, borderRadius: 20 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .skeleton-page {
          min-height: 100vh;
          background: var(--color-bg);
          padding-bottom: var(--space-4xl);
        }
        .skeleton-hero {
          height: 60vh;
          background: var(--color-gray-100);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--space-lg);
        }
        .skeleton-logo-wrapper {
          width: 120px;
          height: 120px;
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-white);
          box-shadow: var(--shadow-sm);
        }
        .pulsing-logo {
          width: 80px;
          object-fit: contain;
          opacity: 0.5;
        }
        .skeleton-title {
          height: 48px;
          width: 50%;
          max-width: 400px;
          border-radius: 8px;
          background: var(--color-white);
        }
        .skeleton-subtitle {
          height: 24px;
          width: 35%;
          max-width: 300px;
          border-radius: 8px;
          background: var(--color-white);
        }
        .skeleton-filters {
          height: 44px;
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
          border-radius: var(--radius-pill);
          background: var(--color-gray-200);
        }
        .skeleton-pulse {
          animation: pulse 1.5s infinite ease-in-out;
        }
        .skeleton-card {
          background: var(--color-white);
          border: 1px solid var(--color-gray-100);
        }
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}
