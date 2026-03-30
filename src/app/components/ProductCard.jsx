'use client';
import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/formatCurrency';

export default function ProductCard({ product }) {
  const settings = useQuery(api.settings.get);
  const { cartItems, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const logoSrc = settings?.logoUrl || '/default-logo.svg';
  const imageSrc = product.imageUrl || logoSrc;
  const lowThreshold = settings?.lowStockThreshold || 5;
  const isLowStock = product.stockCount !== null && product.stockCount !== undefined && product.stockCount <= lowThreshold && product.stockCount > 0;
  const isOutOfStock = !product.isAvailable;
  const inCart = cartItems.find(i => i._id === product._id);

  const handleAdd = () => {
    if (isOutOfStock) return;
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      description: product.description,
    }, quantity);
    setAdded(true);
    setQuantity(1);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      {isOutOfStock && (
        <div className="out-of-stock-overlay">
          <span>Out of Stock</span>
        </div>
      )}
      <div className="product-card-image">
        <img src={imageSrc} alt={product.name} loading="lazy" />
        {isLowStock && !isOutOfStock && (
          <div className="stock-warning">Only {product.stockCount} left</div>
        )}
      </div>
      <div className="product-card-body">
        <h4>{product.name}</h4>
        <p className="product-card-desc">{product.description}</p>
      </div>
      <div className="product-card-footer">
        <span className="product-price">{formatNaira(product.price)}</span>
        {!isOutOfStock && (
          <div className="quantity-control">
            <button
              className="quantity-btn quantity-btn-minus"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="quantity-value">{inCart ? (inCart.quantity) : quantity}</span>
            <button
              className="quantity-btn quantity-btn-plus"
              onClick={() => setQuantity(quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        )}
      </div>
      {!isOutOfStock && (
        <button
          className={`add-to-order-btn ${added ? 'added' : ''}`}
          onClick={handleAdd}
        >
          {added ? '✓ Added!' : inCart ? 'Add More' : 'Add to Order'}
        </button>
      )}
    </div>
  );
}
