'use client';
import { useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const products = useQuery(api.products.list);
  const categories = useQuery(api.categories.list);
  const settings = useQuery(api.settings.get);

  const totalProducts = products?.length || 0;
  const availableProducts = products?.filter(p => p.isAvailable).length || 0;
  const outOfStock = totalProducts - availableProducts;
  const totalCategories = categories?.length || 0;

  const stats = [
    { label: 'Total Products', value: totalProducts, icon: '', color: 'var(--color-primary-red)' },
    { label: 'Available', value: availableProducts, icon: '', color: 'var(--color-success)' },
    { label: 'Out of Stock', value: outOfStock, icon: '', color: 'var(--color-error)' },
    { label: 'Categories', value: totalCategories, icon: '', color: 'var(--color-gold)' },
  ];

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 'var(--space-lg)',
        marginBottom: 'var(--space-2xl)',
      }}>
        {stats.map((stat) => (
          <div key={stat.label} className="card" style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: '4px' }}>{stat.label}</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: stat.color, fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
              </div>
              <div style={{ fontSize: '2rem' }}>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 'var(--space-lg)' }}>
        <h3 style={{ fontFamily: 'var(--font-body)', marginBottom: 'var(--space-lg)' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
          <Link href="/admin/products">
            <button className="btn btn-primary">Manage Products</button>
          </Link>
          <Link href="/admin/categories">
            <button className="btn btn-secondary">Manage Categories</button>
          </Link>
          <Link href="/admin/branding">
            <button className="btn btn-gold">Update Branding</button>
          </Link>
          <Link href="/admin/settings">
            <button className="btn btn-outline">Site Settings</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
