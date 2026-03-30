'use client';
import { useState, useRef } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';

export default function BrandingPage() {
  const settings = useQuery(api.settings.get);
  const updateSettings = useMutation(api.settings.update);
  const generateUploadUrl = useMutation(api.settings.generateUploadUrl);
  const [uploading, setUploading] = useState(null); // 'logo' or 'hero'
  const [primaryColour, setPrimaryColour] = useState(settings?.primaryColour || '#D92626');

  const handleUpload = async (file, type) => {
    if (!file) return;
    setUploading(type);
    try {
      const url = await generateUploadUrl();
      const result = await fetch(url, { method: 'POST', headers: { 'Content-Type': file.type }, body: file });
      const { storageId } = await result.json();
      if (type === 'logo') {
        await updateSettings({ logoId: storageId });
      } else {
        const newIds = [...(settings.heroCarouselIds || []), storageId];
        await updateSettings({ heroCarouselIds: newIds });
      }
    } catch (err) {
      alert('Upload failed: ' + err.message);
    }
    setUploading(null);
  };

  const removeCarouselImage = async (idToRemove) => {
    try {
      const newIds = (settings.heroCarouselIds || []).filter(id => id !== idToRemove);
      await updateSettings({ heroCarouselIds: newIds });
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleColourSave = async () => {
    try {
      await updateSettings({ primaryColour });
      alert('Brand colour updated!');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <div className="settings-grid">
      {/* Logo */}
      <div className="settings-card">
        <h3>Brand Logo</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: 'var(--space-lg)' }}>
          This logo appears on the site, loading screen, and as the favicon.
          Products without images will also use this logo.
        </p>
        {settings?.logoUrl && (
          <div style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
            <img src={settings.logoUrl} alt="Current logo" style={{ maxHeight: 120, borderRadius: 12, margin: '0 auto' }} />
          </div>
        )}
        <div className="image-upload-area">
          <input type="file" accept="image/*" onChange={(e) => handleUpload(e.target.files?.[0], 'logo')} />
          {uploading === 'logo' ? (
            <p>Uploading...</p>
          ) : (
            <>
              <div className="upload-icon" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Upload Image</div>
              <div className="upload-text">{settings?.logoUrl ? 'Upload new logo' : 'Upload logo'}</div>
              <div className="upload-hint">PNG, JPG, SVG recommended</div>
            </>
          )}
        </div>
      </div>

      {/* Hero Carousel */}
      <div className="settings-card">
        <h3>Hero Image Carousel</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: 'var(--space-lg)' }}>
          Upload multiple background images for the hero section to create a beautiful sliding carousel.
        </p>
        
        {settings?.heroCarouselUrls && settings.heroCarouselUrls.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '12px', marginBottom: 'var(--space-lg)' }}>
            {settings.heroCarouselUrls.map((imgInfo) => (
              <div key={imgInfo.id} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--color-gray-200)' }}>
                <img src={imgInfo.url} alt="Carousel item" style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }} />
                <button
                  onClick={() => removeCarouselImage(imgInfo.id)}
                  style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(217,38,38,0.9)', color: 'white', border: 'none', borderRadius: '50%', width: 24, height: 24, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="Remove Image"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="image-upload-area">
          <input type="file" accept="image/*" onChange={(e) => handleUpload(e.target.files?.[0], 'hero')} />
          {uploading === 'hero' ? (
            <p>Uploading...</p>
          ) : (
            <>
              <div className="upload-icon" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Add Image</div>
              <div className="upload-text">Upload to carousel</div>
              <div className="upload-hint">Wide image recommended (1920x800+)</div>
            </>
          )}
        </div>
      </div>

      {/* Brand Colour */}
      <div className="settings-card" style={{ gridColumn: '1 / -1' }}>
        <h3>Brand Colour</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: 'var(--space-lg)' }}>
          Primary colour used for buttons, accents, and highlights across the site.
        </p>
        <div className="color-picker-wrapper">
          <input
            type="color"
            value={primaryColour}
            onChange={(e) => setPrimaryColour(e.target.value)}
          />
          <input
            type="text"
            value={primaryColour}
            onChange={(e) => setPrimaryColour(e.target.value)}
            style={{ maxWidth: 140 }}
          />
          <button className="btn btn-primary btn-sm" onClick={handleColourSave}>Save Colour</button>
        </div>
        <div style={{ marginTop: 'var(--space-md)', display: 'flex', gap: '8px' }}>
          {['#D92626', '#E85D3A', '#D4A846', '#2D8A4E', '#3B82F6', '#8B5CF6'].map(c => (
            <button
              key={c}
              onClick={() => setPrimaryColour(c)}
              style={{
                width: 36, height: 36, borderRadius: '50%', background: c,
                border: primaryColour === c ? '3px solid var(--color-dark)' : '2px solid var(--color-gray-200)',
                cursor: 'pointer',
              }}
              aria-label={`Set colour to ${c}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
