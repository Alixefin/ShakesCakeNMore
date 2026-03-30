'use client';
import { useState, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/formatCurrency';
import Link from 'next/link';

export default function CartDrawer() {
  const settings = useQuery(api.settings.get);
  const { cartItems, cartTotal, cartCount, updateQuantity, removeFromCart, clearCart } = useCart();
  const [open, setOpen] = useState(false);
  const logoSrc = settings?.logoUrl || '/default-logo.svg';

  useEffect(() => {
    const handler = () => setOpen(prev => !prev);
    document.addEventListener('toggle-cart', handler);
    return () => document.removeEventListener('toggle-cart', handler);
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div
        className={`cart-drawer-overlay ${open ? 'open' : ''}`}
        onClick={() => setOpen(false)}
      />
      <div className={`cart-drawer ${open ? 'open' : ''}`} role="dialog" aria-label="Shopping cart">
        <div className="drawer-handle" onClick={() => setOpen(false)} aria-hidden="true" />
        <div className="cart-drawer-header">
          <h3>My Cart ({cartCount})</h3>
          <button className="cart-drawer-close" onClick={() => setOpen(false)} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="cart-drawer-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty" style={{ padding: 'var(--space-2xl) 0' }}>
              <p>Your cart is empty.</p>
              <button 
                className="btn btn-outline" 
                onClick={() => setOpen(false)}
                style={{ marginTop: 'var(--space-md)' }}
              >
                Continue Ordering
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div className="cart-drawer-item" key={item._id}>
                <div className="cart-drawer-item-image">
                  <img src={item.imageUrl || logoSrc} alt={item.name} />
                </div>
                <div className="cart-drawer-item-info">
                  <h4>{item.name}</h4>
                  <div className="item-price">{formatNaira(item.price)}</div>
                  <div className="quantity-control" style={{ marginTop: '8px' }}>
                    <button
                      className="quantity-btn quantity-btn-minus"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      style={{ width: 28, height: 28 }}
                    >
                      −
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      className="quantity-btn quantity-btn-plus"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      style={{ width: 28, height: 28 }}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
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
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: 600, marginBottom: 6 }}>
                      - {formatNaira(Math.floor(item.quantity / item.discountMinQuantity) * item.discountAmount)} off
                    </div>
                  ) : null}
                  <button className="cart-drawer-item-remove" onClick={() => removeFromCart(item._id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="order-summary-row total" style={{ border: 'none', padding: 0, marginTop: 0 }}>
              <span>Total</span>
              <span>{formatNaira(cartTotal)}</span>
            </div>
            <Link href="/checkout" onClick={() => setOpen(false)}>
              <button className="confirm-order-btn" style={{ marginTop: 'var(--space-md)', background: '#cc5500', color: 'white' }}>
                Proceed to Order
              </button>
            </Link>
            <button
              onClick={clearCart}
              style={{
                width: '100%',
                padding: '10px',
                background: 'none',
                color: 'var(--color-gray-500)',
                fontSize: '0.85rem',
                marginTop: '8px',
              }}
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
