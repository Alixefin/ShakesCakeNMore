'use client';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function AdminLoginPage() {
  const settings = useQuery(api.settings.get);
  const passwordRequired = useQuery(api.auth.checkPasswordRequired) ?? true; // assume required until loaded
  
  const login = useMutation(api.auth.login);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const logoSrc = settings?.logoUrl || '/default-logo.svg';
  const brandName = settings?.businessName || 'Shakes Cake and More';

  // Check if already logged in
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('shakescake-admin-token');
    if (token) {
      window.location.href = '/admin/dashboard';
      return null;
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(passwordRequired ? { password } : {});
      localStorage.setItem('shakescake-admin-token', result.token);
      window.location.href = '/admin/dashboard';
    } catch (err) {
      setError(passwordRequired ? 'Invalid password. Please try again.' : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <img src={logoSrc} alt={brandName} />
        <h2>Admin Panel</h2>
        
        {passwordRequired ? (
          <p>Enter your password to access the dashboard</p>
        ) : (
          <div style={{ padding: 'var(--space-md)', background: 'rgba(240,173,78,0.1)', color: 'var(--color-warning)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-md)' }}>
            <strong>No password set!</strong> Log in to secure your dashboard from the settings.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {passwordRequired && (
            <div className="form-group">
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  autoFocus
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ background: 'transparent', padding: '0 var(--space-xs)' }}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
          )}

          {error && (
            <p style={{ color: 'var(--color-error)', fontSize: '0.85rem', marginBottom: '16px' }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: passwordRequired ? 0 : 'var(--space-md)' }}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
