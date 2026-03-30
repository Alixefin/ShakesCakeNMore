'use client';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function Footer() {
  const settings = useQuery(api.settings.get);

  const brandName = settings?.businessName || 'Shakes Cake and More';
  const logoSrc = settings?.logoUrl || '/default-logo.svg';
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact" style={{ textAlign: 'center', padding: 'var(--space-xl) var(--space-md)', background: 'var(--color-bg-warm)', borderTop: '1px solid var(--color-gray-200)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <img src={logoSrc} alt={brandName} style={{ height: '50px', width: '50px', objectFit: 'contain', margin: '0 auto var(--space-md)' }} />
        <h3 style={{ marginBottom: '4px', fontSize: '1.1rem' }}>{brandName}</h3>
        <p style={{ color: 'var(--color-gray-500)', fontSize: '0.85rem', marginBottom: 'var(--space-lg)' }}>
          {settings?.tagline || 'Freshly Baked with Love — Cakes, Pastries, Yoghurt & More'}
        </p>

        <div className="footer-social" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
          {settings?.whatsappNumber && (
            <a href={`https://wa.me/${settings.whatsappNumber.replace(/[\s\-\+\(\)]/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ color: 'var(--color-primary-red)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </a>
          )}
          {settings?.instagramUrl && (
            <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: 'var(--color-dark)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          )}
          {settings?.facebookUrl && (
            <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: 'var(--color-dark)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          )}
          {settings?.tiktokUrl && (
            <a href={settings.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="TikTok" style={{ color: 'var(--color-dark)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5v3a3.5 3.5 0 0 1-3.5-3.5h-3v10z"/></svg>
            </a>
          )}
          {settings?.contactEmail && (
            <a href={`mailto:${settings.contactEmail}`} aria-label="Email" style={{ color: 'var(--color-dark)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          )}
        </div>

        <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>
          © {year} {brandName}. All rights reserved.<br/>
          {settings?.operatingHours || 'Mon - Sat: 8AM - 8PM'}
        </p>
      </div>
    </footer>
  );
}
