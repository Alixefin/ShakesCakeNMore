'use client';
import { useState, useEffect } from 'react';
import PageSkeleton from './components/PageSkeleton';
import AnnouncementBanner from './components/AnnouncementBanner';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import FloatingCart from './components/FloatingCart';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('shakescake_first_load');
    if (hasVisited) {
      setLoading(false);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem('shakescake_first_load', 'true');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (loading) {
    return <PageSkeleton />;
  }

  return (
    <>
      <AnnouncementBanner />
      <main>
        <Hero />
        <MenuSection />
      </main>
      <Footer />
      <FloatingCart />
      <CartDrawer />
    </>
  );
}
