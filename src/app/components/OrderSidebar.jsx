'use client';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/formatCurrency';
import Link from 'next/link';

export default function OrderSidebar() {
  const settings = useQuery(api.settings.get);
  const { cartItems, cartTotal, cartCount, updateQuantity, removeFromCart } = useCart();
  const logoSrc = settings?.logoUrl || '/default-logo.svg';

  if (cartItems.length === 0) {
    return (
      <aside className="order-sidebar">
        <div className="order-sidebar-header">
          <h3>My Order</h3>
          <span className="order-count">0 items</span>
        </div>
        <div className="cart-empty">
          <p>Your cart is empty</p>
          <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>Add items from the menu</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="order-sidebar">
      <div className="order-sidebar-header">
        <h3>My Order</h3>
        <span className="order-count">{cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
      </div>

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
            <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
          </div>
        </div>
      ))}

      <div style={{ marginTop: 'var(--space-lg)' }}>
        <div className="order-summary-row">
          <span>Delivery</span>
          <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>Via WhatsApp</span>
        </div>
        <div className="order-summary-row total">
          <span>TOTAL</span>
          <span>{formatNaira(cartTotal)}</span>
        </div>
      </div>

      <Link href="/checkout">
        <button className="confirm-order-btn">
          Proceed to Checkout
        </button>
      </Link>
    </aside>
  );
}
