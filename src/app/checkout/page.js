'use client';
import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/formatCurrency';
import { formatWhatsAppMessage, getWhatsAppUrl } from '../../utils/whatsapp';
import Link from 'next/link';
import CartDrawer from '../components/CartDrawer';

export default function CheckoutPage() {
  const settings = useQuery(api.settings.get);
  const { cartItems, cartTotal, cartCount, updateQuantity, removeFromCart, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const logoSrc = settings?.logoUrl || '/default-logo.svg';
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    deliveryType: 'Delivery',
    deliveryDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    if (!form.address.trim()) errs.address = 'Delivery address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (cartItems.length === 0) return;

    const message = formatWhatsAppMessage(cartItems, form, settings);
    const whatsappNumber = settings?.whatsappNumber || '+2348143326379';
    const url = getWhatsAppUrl(message, whatsappNumber);

    window.open(url, '_blank');
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="confirmation-screen">
        <div className="confirmation-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2>Order Successful!</h2>
        <p>We&apos;re preparing your order. Your details have been sent via WhatsApp. We&apos;ll confirm shortly.</p>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-700)', marginBottom: '24px' }}>
          WhatsApp: <a href={`https://wa.me/${(settings?.whatsappNumber || '+2348143326379').replace(/[\s\-\+\(\)]/g, '')}`} style={{ color: 'var(--color-primary-red)', fontWeight: 600 }}>{settings?.whatsappNumber || '+234 814 332 6379'}</a>
        </p>
        <Link href="/">
          <button className="btn btn-primary btn-lg">Go Home</button>
        </Link>
        <Link href="/">
          <button className="btn btn-outline" style={{ marginTop: '12px' }}>
            Back to Menu
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <CartDrawer />

      <div className="checkout-content">
        {/* Order Summary */}
        <div className="checkout-section">
          <h3>Order Summary</h3>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 'var(--space-xl)', color: 'var(--color-gray-500)' }}>
              <p>Your cart is empty</p>
              <Link href="/">
                <button className="btn btn-primary" style={{ marginTop: '16px' }}>Browse Menu</button>
              </Link>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div className="order-item" key={item._id}>
                  <div className="order-item-image">
                    <img src={item.imageUrl || logoSrc} alt={item.name} />
                  </div>
                  <div className="order-item-info">
                    <h4>{item.name}</h4>
                    <div className="order-item-price">{formatNaira(item.price)}</div>
                  </div>
                  <div className="order-item-controls">
                    <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                  </div>
                  <div style={{ minWidth: 80, textAlign: 'right' }}>
                    <div style={{ fontWeight: 700 }}>
                      {(() => {
                        let itemTotal = item.price * item.quantity;
                        if (item.hasQuantityDiscount && item.discountMinQuantity && item.quantity >= item.discountMinQuantity && item.discountAmount) {
                          const discountMultipliers = Math.floor(item.quantity / item.discountMinQuantity);
                          itemTotal -= (item.discountAmount * discountMultipliers);
                        }
                        return formatNaira(itemTotal);
                      })()}
                    </div>
                    {item.hasQuantityDiscount && item.discountMinQuantity && item.quantity >= item.discountMinQuantity && item.discountAmount ? (
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 600, marginTop: 4 }}>
                        Save {formatNaira(Math.floor(item.quantity / item.discountMinQuantity) * item.discountAmount)}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 'var(--space-lg)' }}>
                <div className="order-summary-row">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>{formatNaira(cartTotal)}</span>
                </div>
                <div className="order-summary-row">
                  <span>Delivery</span>
                  <span style={{ color: 'var(--color-gray-500)', fontSize: '0.85rem' }}>Via WhatsApp</span>
                </div>
                <div className="order-summary-row total">
                  <span>Grand Total</span>
                  <span>{formatNaira(cartTotal)}</span>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginTop: 'var(--space-md)', fontStyle: 'italic' }}>
                💬 Delivery arrangements are confirmed on WhatsApp
              </p>
            </>
          )}
        </div>

        {/* Customer Form */}
        {cartItems.length > 0 && (
          <div className="checkout-section">
            <h3>Your Details</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  style={errors.fullName ? { borderColor: 'var(--color-error)' } : {}}
                />
                {errors.fullName && <span style={{ color: 'var(--color-error)', fontSize: '0.8rem' }}>{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+234 8XX XXX XXXX"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  style={errors.phone ? { borderColor: 'var(--color-error)' } : {}}
                />
                {errors.phone && <span style={{ color: 'var(--color-error)', fontSize: '0.8rem' }}>{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="address">Delivery Address *</label>
                <textarea
                  id="address"
                  placeholder="Enter your delivery address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  style={errors.address ? { borderColor: 'var(--color-error)' } : {}}
                />
                {errors.address && <span style={{ color: 'var(--color-error)', fontSize: '0.8rem' }}>{errors.address}</span>}
              </div>

              <div className="form-group">
                <label>Delivery Type *</label>
                <div className="radio-group">
                  <div className="radio-option">
                    <input
                      type="radio"
                      id="delivery"
                      name="deliveryType"
                      value="Delivery"
                      checked={form.deliveryType === 'Delivery'}
                      onChange={(e) => handleChange('deliveryType', e.target.value)}
                    />
                    <label htmlFor="delivery">🚗 Delivery</label>
                  </div>
                  <div className="radio-option">
                    <input
                      type="radio"
                      id="pickup"
                      name="deliveryType"
                      value="Pickup"
                      checked={form.deliveryType === 'Pickup'}
                      onChange={(e) => handleChange('deliveryType', e.target.value)}
                    />
                    <label htmlFor="pickup">🏪 Pickup</label>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="deliveryDate">Preferred Date (Optional)</label>
                <input
                  id="deliveryDate"
                  type="date"
                  value={form.deliveryDate}
                  onChange={(e) => handleChange('deliveryDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label htmlFor="notes">Additional Notes (Optional)</label>
                <textarea
                  id="notes"
                  placeholder="Special requests, cake inscriptions, etc."
                  rows={3}
                  value={form.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                />
              </div>

              <button 
                type="submit"
                className="btn btn-primary" 
                style={{ width: '100%', marginBottom: '16px', background: '#25D366' }}
              >
                Send Order via WhatsApp
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
