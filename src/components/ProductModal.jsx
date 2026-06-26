import React from 'react';
import { X, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductModal.css';

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="modal-grid">
          <div className="modal-image-container">
            <img src={product.image} alt={product.name} className="modal-image" />
          </div>
          
          <div className="modal-info">
            <span className="modal-category">{product.category}</span>
            <h2 className="modal-title">{product.name}</h2>
            <p className="modal-price">{product.price.toLocaleString('fr-DZ')} DA</p>
            
            <p className="modal-description">{product.description}</p>
            
            <div className="modal-actions">
              <button 
                className="btn-primary" 
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
              >
                <ShoppingCart size={20} />
                Ajouter au panier
              </button>
              
              <Link to={`/product/${product.id}`} className="btn-secondary" onClick={onClose}>
                Voir les détails
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
