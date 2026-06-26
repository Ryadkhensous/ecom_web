import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (user) {
      navigate('/checkout');
    } else {
      // Rediriger vers login avec une indication qu'il faut se connecter
      navigate('/login');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <div className="container">
          <h2>Votre panier est vide</h2>
          <p>Découvrez nos collections pour trouver votre bonheur.</p>
          <Link to="/shop" className="btn-primary" style={{ display: 'inline-flex', marginTop: '2rem' }}>
            Aller à la boutique <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">Votre Panier</h1>
        
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                
                <div className="cart-item-details">
                  <span className="cart-item-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">{item.price.toLocaleString('fr-DZ')} DA</p>
                </div>
                
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h3>Résumé de la commande</h3>
            <div className="summary-row">
              <span>Sous-total</span>
              <span>{cartTotal.toLocaleString('fr-DZ')} DA</span>
            </div>
            <div className="summary-row">
              <span>Livraison</span>
              <span>{cartTotal > 15000 ? 'Gratuite' : '800 DA'}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{(cartTotal + (cartTotal > 15000 ? 0 : 800)).toLocaleString('fr-DZ')} DA</span>
            </div>
            
            <button onClick={handleCheckout} className="btn-primary checkout-btn" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem', width: '100%' }}>
              Procéder au paiement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
