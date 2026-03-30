'use client';
import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const settings = useQuery(api.settings.get);
  const [token, setToken] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const isLoginPage = pathname === '/admin';
  const session = useQuery(api.auth.verifySession, (token && !isLoginPage) ? { token } : 'skip');
  const logoutMutation = useMutation(api.auth.logout);

  const logoSrc = settings?.logoUrl || '/default-logo.svg';
  const brandName = settings?.businessName || 'Shakes Cake and More';

  useEffect(() => {
    if (!isLoginPage) {
      const t = localStorage.getItem('shakescake-admin-token');
      if (!t) {
        window.location.href = '/admin';
      } else {
        setToken(t);
      }
    }
  }, [isLoginPage]);

  useEffect(() => {
    if (!isLoginPage && session && !session.valid) {
      localStorage.removeItem('shakescake-admin-token');
      window.location.href = '/admin';
    }
  }, [session, isLoginPage]);

  const handleLogout = async () => {
    if (token) {
      try {
        await logoutMutation({ token });
      } catch (e) { /* ignore */ }
    }
    localStorage.removeItem('shakescake-admin-token');
    window.location.href = '/admin';
  };

  // If login page, just render children without sidebar
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Prevent flash of protected content
  if (!token || (session && !session.valid)) {
    return null; // Loading state essentially
  }

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: '' },
    { href: '/admin/products', label: 'Products', icon: '' },
    { href: '/admin/categories', label: 'Categories', icon: '' },
    { href: '/admin/branding', label: 'Branding', icon: '' },
    { href: '/admin/settings', label: 'Settings', icon: '' },
  ];

  const currentPage = navItems.find(item => pathname === item.href)?.label || 'Dashboard';

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-logo">
          <img src={logoSrc} alt={brandName} />
          <span>Admin</span>
        </div>
        <ul className="admin-nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={pathname.startsWith(item.href) ? 'active' : ''}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 'auto', padding: '24px' }}>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '10px',
              background: 'rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)',
              borderRadius: '8px',
              fontSize: '0.9rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              className="hamburger admin-hamburger"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <span /><span /><span />
            </button>
            <h2>{currentPage}</h2>
          </div>
          <Link href="/" style={{ color: 'var(--color-primary-red)', fontWeight: 600, fontSize: '0.9rem' }}>
            ← View Site
          </Link>
        </div>
        <div className="admin-content">
          {children}
        </div>
      </div>

      <style jsx>{`
        .admin-hamburger { display: none; }
        @media (max-width: 767px) {
          .admin-hamburger { display: flex; }
        }
      `}</style>
    </div>
  );
}
