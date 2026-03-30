'use client';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';

export default function CategoryManagerPage() {
  const categories = useQuery(api.categories.list);
  const createCategory = useMutation(api.categories.create);
  const updateCategory = useMutation(api.categories.update);
  const removeCategory = useMutation(api.categories.remove);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', icon: '' });
  const [error, setError] = useState('');

  const resetForm = () => { setForm({ name: '', icon: '' }); setEditingId(null); setError(''); };

  const openEdit = (cat) => {
    setForm({ name: cat.name, icon: cat.icon });
    setEditingId(cat._id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setError('');
    try {
      if (editingId) {
        await updateCategory({ id: editingId, name: form.name, icon: form.icon });
      } else {
        await createCategory({ name: form.name, icon: form.icon });
      }
      setShowModal(false);
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeCategory({ id });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <div className="data-table-wrapper">
        <div className="data-table-header">
          <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 700 }}>
            Categories ({categories?.length || 0})
          </h3>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>+ Add Category</button>
        </div>

        {!categories || categories.length === 0 ? (
          <div style={{ padding: 'var(--space-3xl)', textAlign: 'center', color: 'var(--color-gray-500)' }}>
            <p>No categories yet. Add categories like Cakes, Pastries, Drinks, etc.</p>
          </div>
        ) : (
          <div style={{ padding: 'var(--space-md)' }}>
            {categories.map((cat) => (
              <div key={cat._id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 'var(--space-md)',
                borderBottom: '1px solid var(--color-gray-100)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
                  <span style={{ fontWeight: 600 }}>{cat.name}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-sm btn-outline" onClick={() => openEdit(cat)}>Edit</button>
                  <button className="btn btn-sm" style={{ background: 'var(--color-error)', color: 'white' }} onClick={() => handleDelete(cat._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit Category' : 'Add Category'}</h3>
              <button className="cart-drawer-close" onClick={() => { setShowModal(false); resetForm(); }}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Category Name *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Cakes" required />
                </div>
                <div className="form-group">
                  <label>Category Icon (e.g. text or SVG class)</label>
                  <input value={form.icon} onChange={e => setForm({...form, icon: e.target.value})} placeholder="Optional icon label" />
                </div>
                {error && <p style={{ color: 'var(--color-error)', fontSize: '0.9rem', marginBottom: '16px' }}>{error}</p>}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Add Category'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
