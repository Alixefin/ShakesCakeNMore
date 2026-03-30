'use client';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function Footer() {
  const settings = useQuery(api.settings.get);

  const brandName = settings?.businessName || 'Shakes Cake and More';
  const logoSrc = settings?.logoUrl || '/default-logo.svg';
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact" style={{ textAlign: 'center', padding: 'var(--space-3xl) var(--space-md)', background: 'var(--color-bg-warm)', borderTop: '1px solid var(--color-gray-200)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <img src={logoSrc} alt={brandName} style={{ height: '60px', width: '60px', objectFit: 'contain', margin: '0 auto var(--space-md)' }} />
        <h3 style={{ marginBottom: 'var(--space-xs)' }}>{brandName}</h3>
        <p style={{ color: 'var(--color-gray-500)', fontSize: '0.9rem', marginBottom: 'var(--space-lg)' }}>
          {settings?.tagline || 'Freshly Baked with Love — Cakes, Pastries, Yoghurt & More'}
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
          {settings?.whatsappNumber && (
            <a href={`https://wa.me/${settings.whatsappNumber.replace(/[\s\-\+\(\)]/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary-red)', fontWeight: 600 }}>
              WhatsApp
            </a>
          )}
          {settings?.contactEmail && (
            <a href={`mailto:${settings.contactEmail}`} style={{ color: 'var(--color-gray-700)' }}>
              Email Us
            </a>
          )}
        </div>

        <div className="footer-social" style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
          {settings?.instagramUrl && (
            <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Instagram</a>
          )}
          {settings?.facebookUrl && (
            <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Facebook</a>
          )}
          {settings?.tiktokUrl && (
            <a href={settings.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="TikTok" style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>TikTok</a>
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
