import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-details-page not-found">
        <div className="container">
          <h2>Produit introuvable</h2>
          <p>Le produit que vous recherchez n'existe pas ou a été supprimé.</p>
          <Link to="/shop" className="btn-primary" style={{ display: 'inline-flex', marginTop: '2rem' }}>
            <ArrowLeft size={20} /> Retour à la boutique
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="container">
        <Link to="/shop" className="back-link">
          <ArrowLeft size={20} /> Retour à la boutique
        </Link>
        
        <div className="details-grid">
          <div className="details-image-container">
            <img src={product.image} alt={product.name} className="details-image" />
          </div>
          
          <div className="details-info">
            <div className="details-header">
              <span className="details-category">{product.category}</span>
              <h1 className="details-title">{product.name}</h1>
              <p className="details-price">{product.price.toLocaleString('fr-DZ')} DA</p>
            </div>
            
            <div className="details-description">
              <h3>Description</h3>
              <p>{product.description}</p>
              <p>
                Découvrez le summum de l'élégance avec notre {product.name.toLowerCase()}. 
                Conçu avec des matériaux de haute qualité pour garantir durabilité et style. 
                Parfait pour compléter votre tenue en toute occasion.
              </p>
            </div>
            
            <div className="details-actions">
              <button className="btn-primary add-to-cart-large" onClick={() => addToCart(product)}>
                <ShoppingCart size={20} />
                Ajouter au panier
              </button>
            </div>
            
            <div className="details-features">
              <div className="feature-small">
                <Truck size={24} className="text-primary" />
                <span>Livraison rapide</span>
              </div>
              <div className="feature-small">
                <ShieldCheck size={24} className="text-primary" />
                <span>Paiement sécurisé</span>
              </div>
              <div className="feature-small">
                <RefreshCw size={24} className="text-primary" />
                <span>Retour 30 jours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
