'use client';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/formatCurrency';

export default function FloatingCart() {
  const { cartCount, cartTotal } = useCart();

  if (cartCount === 0) return null;

  return (
    <button
      className="floating-cart"
      onClick={() => document.dispatchEvent(new CustomEvent('toggle-cart'))}
      aria-label={`View cart - ${cartCount} items, total ${formatNaira(cartTotal)}`}
    >
      <div className="floating-cart-info" style={{ position: 'relative' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
        <span className="floating-cart-count" style={{ position: 'absolute', top: '-8px', right: '-10px', fontSize: '0.7rem', width: 20, height: 20, border: '2px solid var(--color-dark)' }}>{cartCount}</span>
        <span style={{ marginLeft: '16px' }}>View Cart</span>
      </div>
      <span className="floating-cart-total">{formatNaira(cartTotal)}</span>
    </button>
  );
}
