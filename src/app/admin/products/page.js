'use client';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { formatNaira } from '../../../utils/formatCurrency';

export default function ProductManagerPage() {
  const products = useQuery(api.products.list);
  const categories = useQuery(api.categories.list);
  const settings = useQuery(api.settings.get);
  const createProduct = useMutation(api.products.create);
  const updateProduct = useMutation(api.products.update);
  const removeProduct = useMutation(api.products.remove);
  const toggleAvailability = useMutation(api.products.toggleAvailability);
  const generateUploadUrl = useMutation(api.products.generateUploadUrl);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [uploading, setUploading] = useState(false);
  
  // Category inline creation states
  const createCategory = useMutation(api.categories.create);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');

  const [form, setForm] = useState({
    name: '', description: '', price: '', category: '', isAvailable: true, stockCount: '', imageId: null,
    hasQuantityDiscount: false, discountMinQuantity: '', discountAmount: ''
  });

  const logoSrc = settings?.logoUrl || '/default-logo.svg';

  const resetForm = () => {
    setForm({ name: '', description: '', price: '', category: '', isAvailable: true, stockCount: '', imageId: null, hasQuantityDiscount: false, discountMinQuantity: '', discountAmount: '' });
    setEditingId(null);
  };

  const openAdd = () => {
    resetForm();
    if (categories?.length > 0) {
      setForm(prev => ({ ...prev, category: categories[0]._id }));
    }
    setShowModal(true);
  };

  const openEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      isAvailable: product.isAvailable,
      stockCount: product.stockCount != null ? String(product.stockCount) : '',
      imageId: product.imageId || null,
      hasQuantityDiscount: product.hasQuantityDiscount || false,
      discountMinQuantity: product.discountMinQuantity ? String(product.discountMinQuantity) : '',
      discountAmount: product.discountAmount ? String(product.discountAmount) : '',
    });
    setEditingId(product._id);
    setShowModal(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await generateUploadUrl();
      const result = await fetch(url, { method: 'POST', headers: { 'Content-Type': file.type }, body: file });
      const { storageId } = await result.json();
      setForm(prev => ({ ...prev, imageId: storageId }));
    } catch (err) {
      alert('Failed to upload image');
    }
    setUploading(false);
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    setCategoryError('');
    try {
      const catId = await createCategory({ name: newCategoryName, icon: '' });
      setForm(prev => ({ ...prev, category: catId }));
      setShowCategoryModal(false);
      setNewCategoryName('');
    } catch (err) {
      setCategoryError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) return;

    const data = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      category: form.category,
      isAvailable: form.isAvailable,
      stockCount: form.stockCount ? Number(form.stockCount) : undefined,
      imageId: form.imageId || undefined,
      hasQuantityDiscount: form.hasQuantityDiscount,
      discountMinQuantity: form.hasQuantityDiscount && form.discountMinQuantity ? Number(form.discountMinQuantity) : undefined,
      discountAmount: form.hasQuantityDiscount && form.discountAmount ? Number(form.discountAmount) : undefined,
    };

    try {
      if (editingId) {
        await updateProduct({ id: editingId, ...data });
      } else {
        await createProduct(data);
      }
      setShowModal(false);
      resetForm();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeProduct({ id });
      setDeleteConfirm(null);
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const getCategoryName = (catId) => categories?.find(c => c._id === catId)?.name || '—';

  return (
    <div>
      <div className="data-table-wrapper">
        <div className="data-table-header">
          <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 700 }}>
            All Products ({products?.length || 0})
          </h3>
          <button className="btn btn-primary" onClick={openAdd}>+ Add Product</button>
        </div>

        {!products || products.length === 0 ? (
          <div style={{ padding: 'var(--space-3xl)', textAlign: 'center', color: 'var(--color-gray-500)' }}>
            <p>No products yet. Add your first product!</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Available</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <div className="table-product-cell">
                        <img
                          src={product.imageUrl || logoSrc}
                          alt={product.name}
                          className="table-product-img"
                        />
                        <div>
                          <div style={{ fontWeight: 600 }}>{product.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {product.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge badge-gray">{getCategoryName(product.category)}</span></td>
                    <td style={{ fontWeight: 600 }}>{formatNaira(product.price)}</td>
                    <td>{product.stockCount != null ? product.stockCount : '∞'}</td>
                    <td>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={product.isAvailable}
                          onChange={() => toggleAvailability({ id: product._id })}
                        />
                        <span className="toggle-slider" />
                      </label>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-sm btn-outline" onClick={() => openEdit(product)}>Edit</button>
                        <button
                          className="btn btn-sm"
                          style={{ background: 'var(--color-error)', color: 'white' }}
                          onClick={() => setDeleteConfirm(product._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit Product' : 'Add Product'}</h3>
              <button className="cart-drawer-close" onClick={() => { setShowModal(false); resetForm(); }}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Birthday Cake" required />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Short description" rows={2} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Price (₦) *</label>
                    <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="0" required min="0" />
                  </div>
                  <div className="form-group">
                    <label>Stock Count</label>
                    <input type="number" value={form.stockCount} onChange={e => setForm({...form, stockCount: e.target.value})} placeholder="Leave empty for unlimited" min="0" />
                  </div>
                </div>

                {/* Quantity Discount Setup */}
                <div className="form-group">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--color-bg-warm)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.95rem' }}>Quantity Discount</strong>
                      <span style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)' }}>Offer a bundled discount (e.g., Buy 2, Save ₦100)</span>
                    </div>
                    <label className="toggle-switch" style={{ marginBottom: 0 }}>
                      <input type="checkbox" checked={form.hasQuantityDiscount} onChange={(e) => setForm({...form, hasQuantityDiscount: e.target.checked})} />
                      <span className="toggle-slider" />
                    </label>
                  </div>
                  
                  {form.hasQuantityDiscount && (
                    <div className="form-row" style={{ marginTop: 'var(--space-md)' }}>
                      <div className="form-group">
                        <label>Trigger Quantity *</label>
                        <input type="number" value={form.discountMinQuantity} onChange={e => setForm({...form, discountMinQuantity: e.target.value})} placeholder="e.g. 2" required={form.hasQuantityDiscount} min="2" />
                      </div>
                      <div className="form-group">
                        <label>Discount Amount (₦) *</label>
                        <input type="number" value={form.discountAmount} onChange={e => setForm({...form, discountAmount: e.target.value})} placeholder="e.g. 100" required={form.hasQuantityDiscount} min="1" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} required style={{ flex: 1 }}>
                      <option value="">Select a category</option>
                      {categories?.map(cat => (
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                      ))}
                    </select>
                    <button type="button" className="btn btn-outline" onClick={() => setShowCategoryModal(true)} style={{ padding: '0 16px' }}>
                      + New
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label>Product Image</label>
                  <div className="image-upload-area">
                    <input type="file" accept="image/*" onChange={handleImageUpload} />
                    {uploading ? (
                      <p>Uploading...</p>
                    ) : form.imageId ? (
                      <p>Image successfully uploaded</p>
                    ) : (
                      <div className="upload-placeholder">
                        <div className="upload-icon" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Upload Image</div>
                        <span className="upload-text">Click or drag image here</span>
                        <div className="upload-hint">PNG, JPG up to 5MB</div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <label className="toggle-switch" style={{ marginBottom: 0 }}>
                    <input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({...form, isAvailable: e.target.checked})} />
                    <span className="toggle-slider" />
                  </label>
                  <span style={{ fontSize: '0.9rem' }}>Available for order</span>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Add Product'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
            <div className="modal-body" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
              <div style={{ fontSize: '1.2rem', marginBottom: 'var(--space-md)', color: 'var(--color-error)', fontWeight: 'bold' }}>Warning</div>
              <h3 style={{ marginBottom: 'var(--space-sm)' }}>Delete Product?</h3>
              <p style={{ color: 'var(--color-gray-500)', marginBottom: 'var(--space-lg)' }}>This action cannot be undone.</p>
              <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
                <button className="btn btn-outline" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                <button className="btn" style={{ background: 'var(--color-error)', color: 'white' }} onClick={() => handleDelete(deleteConfirm)}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inline Category Creation Modal */}
      {showCategoryModal && (
        <div className="modal-overlay" onClick={() => setShowCategoryModal(false)} style={{ zIndex: 1100 }}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
            <div className="modal-header">
              <h3>Add New Category</h3>
              <button className="cart-drawer-close" onClick={() => setShowCategoryModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Category Name *</label>
                <input 
                  value={newCategoryName} 
                  onChange={e => setNewCategoryName(e.target.value)} 
                  placeholder="e.g. Cakes" 
                  autoFocus 
                />
              </div>
              {categoryError && <p style={{ color: 'var(--color-error)', fontSize: '0.9rem', marginBottom: '16px' }}>{categoryError}</p>}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline" onClick={() => setShowCategoryModal(false)}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={handleCreateCategory}>Create & Select</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
