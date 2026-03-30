'use client';
import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';

export default function SiteSettingsPage() {
  const settings = useQuery(api.settings.get);
  const updateSettings = useMutation(api.settings.update);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    businessName: '',
    whatsappNumber: '',
    tagline: '',
    operatingHours: '',
    contactEmail: '',
    instagramUrl: '',
    facebookUrl: '',
    tiktokUrl: '',
    announcementEnabled: false,
    announcementText: '',
    lowStockThreshold: 5,
    currencySymbol: '₦',
    adminPassword: '',
  });

  useEffect(() => {
    if (settings) {
      setForm({
        businessName: settings.businessName || '',
        whatsappNumber: settings.whatsappNumber || '',
        tagline: settings.tagline || '',
        operatingHours: settings.operatingHours || '',
        contactEmail: settings.contactEmail || '',
        instagramUrl: settings.instagramUrl || '',
        facebookUrl: settings.facebookUrl || '',
        tiktokUrl: settings.tiktokUrl || '',
        announcementEnabled: settings.announcementEnabled || false,
        announcementText: settings.announcementText || '',
        lowStockThreshold: settings.lowStockThreshold || 5,
        currencySymbol: settings.currencySymbol || '₦',
        adminPassword: settings.adminPassword || '',
      });
    }
  }, [settings]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isPasswordChanged = form.adminPassword !== (settings?.adminPassword || '');
      await updateSettings(form);
      if (isPasswordChanged) {
        localStorage.removeItem('shakescake-admin-token');
        alert('Password updated! Please log in again.');
        window.location.href = '/admin';
      } else {
        alert('Settings saved successfully!');
      }
    } catch (err) {
      alert('Error saving: ' + err.message);
    }
    setSaving(false);
  };

  return (
    <form onSubmit={handleSave}>
      <div className="settings-grid">
        {/* Business Info */}
        <div className="settings-card">
          <h3>Business Information</h3>
          <div className="form-group">
            <label>Business Name</label>
            <input value={form.businessName} onChange={e => setForm({...form, businessName: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Tagline / Welcome Text</label>
            <textarea value={form.tagline} onChange={e => setForm({...form, tagline: e.target.value})} rows={2} />
          </div>
          <div className="form-group">
            <label>Operating Hours</label>
            <input value={form.operatingHours} onChange={e => setForm({...form, operatingHours: e.target.value})} placeholder="Mon-Sat: 8AM-8PM" />
          </div>
          <div className="form-group">
            <label>Currency Symbol</label>
            <input value={form.currencySymbol} onChange={e => setForm({...form, currencySymbol: e.target.value})} style={{ maxWidth: 100 }} />
          </div>
        </div>

        {/* Contact */}
        <div className="settings-card">
          <h3>Contact & Social</h3>
          <div className="form-group">
            <label>WhatsApp Number</label>
            <input value={form.whatsappNumber} onChange={e => setForm({...form, whatsappNumber: e.target.value})} placeholder="+2348XXXXXXXXX" />
            <span style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>International format with country code</span>
          </div>
          <div className="form-group">
            <label>Contact Email</label>
            <input type="email" value={form.contactEmail} onChange={e => setForm({...form, contactEmail: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Instagram URL</label>
            <input value={form.instagramUrl} onChange={e => setForm({...form, instagramUrl: e.target.value})} placeholder="https://instagram.com/..." />
          </div>
          <div className="form-group">
            <label>Facebook URL</label>
            <input value={form.facebookUrl} onChange={e => setForm({...form, facebookUrl: e.target.value})} placeholder="https://facebook.com/..." />
          </div>
          <div className="form-group">
            <label>TikTok URL</label>
            <input value={form.tiktokUrl} onChange={e => setForm({...form, tiktokUrl: e.target.value})} placeholder="https://tiktok.com/..." />
          </div>
        </div>

        {/* Announcement */}
        <div className="settings-card">
          <h3>Announcement Banner</h3>
          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <label className="toggle-switch" style={{ marginBottom: 0 }}>
              <input type="checkbox" checked={form.announcementEnabled} onChange={e => setForm({...form, announcementEnabled: e.target.checked})} />
              <span className="toggle-slider" />
            </label>
            <span>Show announcement banner</span>
          </div>
          {form.announcementEnabled && (
            <div className="form-group">
              <label>Banner Text</label>
              <input value={form.announcementText} onChange={e => setForm({...form, announcementText: e.target.value})} placeholder="Free delivery this weekend!" />
            </div>
          )}
        </div>

        {/* Stock */}
        <div className="settings-card">
          <h3>Stock Settings</h3>
          <div className="form-group">
            <label>Low Stock Threshold</label>
            <input type="number" value={form.lowStockThreshold} onChange={e => setForm({...form, lowStockThreshold: Number(e.target.value)})} min={1} style={{ maxWidth: 120 }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>Show warning when stock falls below this number</span>
          </div>
        </div>

        {/* Security */}
        <div className="settings-card">
          <h3>Security</h3>
          <div className="form-group">
            <label>Admin Dashboard Password</label>
            <input 
              type="text" 
              value={form.adminPassword} 
              onChange={e => setForm({...form, adminPassword: e.target.value})} 
              placeholder="Leave empty for no password" 
            />
            <span style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>Used to securely lock this admin dashboard.</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 'var(--space-xl)', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
          {saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </div>
    </form>
  );
}
