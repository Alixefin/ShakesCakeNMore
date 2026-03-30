'use client';
import { useState, useMemo } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import CategoryFilter from './CategoryFilter';
import ProductCard from './ProductCard';
import OrderSidebar from './OrderSidebar';

export default function MenuSection() {
  const products = useQuery(api.products.list);
  const categories = useQuery(api.categories.list);
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (activeCategory === 'all') return products;
    return products.filter(p => p.category === activeCategory);
  }, [products, activeCategory]);

  const isLoading = products === undefined;

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="menu-header">
          <h2>Our Menu</h2>
          <p>Browse our delicious selection of cakes, pastries, drinks and more</p>
        </div>

        <CategoryFilter
          categories={categories || []}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <div className="menu-layout" style={{ marginTop: 'var(--space-xl)' }}>
          <div>
            {isLoading ? (
              <div className="product-grid">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="product-card">
                    <div className="skeleton" style={{ height: 200 }} />
                    <div style={{ padding: 16 }}>
                      <div className="skeleton" style={{ height: 20, width: '70%', marginBottom: 8 }} />
                      <div className="skeleton" style={{ height: 14, width: '100%', marginBottom: 8 }} />
                      <div className="skeleton" style={{ height: 14, width: '40%' }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-3xl)', color: 'var(--color-gray-500)' }}>
                <h3>No products yet</h3>
                <p>Check back soon for our delicious menu!</p>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
          <OrderSidebar />
        </div>
      </div>
    </section>
  );
}
