import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye } from 'lucide-react';
import ProductModal from './ProductModal';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="product-card animate-fade-in" onClick={() => setIsModalOpen(true)} style={{ cursor: 'pointer' }}>
        <div className="product-image-container">
          <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
          <div className="product-overlay">
            <button className="view-btn" onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}>
              <Eye size={18} />
              Aperçu
            </button>
            <button className="add-to-cart-btn" onClick={(e) => { e.stopPropagation(); addToCart(product); }}>
              <ShoppingCart size={18} />
              Ajouter
            </button>
          </div>
        </div>
        <div className="product-info">
          <span className="product-category">{product.category}</span>
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">{product.price.toLocaleString('fr-DZ')} DA</p>
        </div>
      </div>

      {isModalOpen && (
        <ProductModal product={product} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
}
