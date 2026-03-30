'use client';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useState, useEffect } from 'react';

export default function Hero() {
  const settings = useQuery(api.settings.get);
  const [currentIdx, setCurrentIdx] = useState(0);

  const tagline = settings?.tagline || 'Freshly Baked with Love — Cakes, Pastries, Yoghurt & More';
  
  const carouselImages = settings?.heroCarouselUrls?.length > 0 
    ? settings.heroCarouselUrls.map(img => img.url) 
    : (settings?.heroImageUrl ? [settings.heroImageUrl] : []);

  useEffect(() => {
    if (carouselImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-bg" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {carouselImages.map((url, idx) => (
          <img 
            key={idx}
            src={url} 
            alt={`Hero background ${idx + 1}`} 
            style={{
               position: 'absolute',
               inset: 0,
               width: '100%',
               height: '100%',
               objectFit: 'cover',
               opacity: idx === currentIdx ? 0.3 : 0,
               transition: 'opacity 1s ease-in-out',
            }}
          />
        ))}
      </div>
      <div className="hero-pattern" />
      <div className="hero-content">
        <div className="hero-logo-container" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <img 
            src={settings?.logoUrl || '/default-logo.svg'} 
            alt="Brand Logo" 
            style={{ 
              height: '100px', 
              width: '100px', 
              objectFit: 'contain', 
              display: 'inline-block',
              background: 'rgba(255,255,255,0.9)',
              padding: '12px',
              borderRadius: '50%',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }} 
          />
        </div>
        <h1 style={{ textAlign: 'center', margin: '0 auto var(--space-lg)' }}>Delicious Treats, Delivered to Your Doorstep</h1>
        <p className="hero-tagline" style={{ textAlign: 'center', margin: '0 auto var(--space-xl)' }}>{tagline}</p>
        <div className="hero-cta" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary btn-lg" onClick={scrollToMenu}>
            Order Now
          </button>
          <button className="btn btn-outline btn-lg" onClick={scrollToMenu}>
            View Menu
          </button>
        </div>
      </div>
    </section>
  );
}
