import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { MapPin, Phone, User, CheckCircle, ArrowLeft, Home, Building } from 'lucide-react';
import './Checkout.css';

const WILAYAS = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna", "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira", "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou", "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda", "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine", "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla", "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès", "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela", "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma", "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar", "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt", "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa"
];

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: '',
    wilaya: '',
    address: '',
    notes: '',
    deliveryType: 'domicile'
  });

  const deliveryFee = cartTotal > 15000 ? 0 : 800;
  const finalTotal = cartTotal + deliveryFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici on enverrait normalement la commande à un backend (API) ou par email.
    // Pour l'instant, on simule le succès.
    clearCart();
    navigate('/success');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page empty-checkout">
        <div className="container">
          <h2>Votre panier est vide</h2>
          <Link to="/shop" className="btn-primary" style={{ display: 'inline-flex', marginTop: '1rem' }}>
            Retour à la boutique
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <Link to="/cart" className="back-link">
            <ArrowLeft size={20} /> Retour au panier
          </Link>
          <h1>Validation de Commande</h1>
        </div>

        <div className="checkout-grid">
          {/* Formulaire de livraison */}
          <div className="checkout-form-container">
            <div className="checkout-card">
              <h2><MapPin size={24} /> Adresse de Livraison</h2>
              <p className="payment-notice">
                Le paiement se fera en espèces à la livraison (Cash on Delivery).
              </p>

              <form onSubmit={handleSubmit} className="delivery-form">
                <div className="form-group">
                  <label>Nom complet</label>
                  <div className="input-with-icon">
                    <User size={18} className="input-icon" />
                    <input 
                      type="text" 
                      name="fullName"
                      placeholder="Nom et Prénom" 
                      required 
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Numéro de téléphone</label>
                  <div className="input-with-icon">
                    <Phone size={18} className="input-icon" />
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="05XX XX XX XX" 
                      required 
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Wilaya</label>
                    <select 
                      name="wilaya" 
                      required 
                      value={formData.wilaya}
                      onChange={handleChange}
                      className="wilaya-select"
                    >
                      <option value="">Sélectionnez votre wilaya</option>
                      {WILAYAS.map(w => (
                        <option key={w} value={w}>{w}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Type de livraison</label>
                  <div className="delivery-type-options">
                    <label className={`delivery-type-card ${formData.deliveryType === 'domicile' ? 'selected' : ''}`}>
                      <input 
                        type="radio" 
                        name="deliveryType" 
                        value="domicile"
                        checked={formData.deliveryType === 'domicile'}
                        onChange={handleChange}
                      />
                      <Home size={20} className="delivery-icon" />
                      <div className="delivery-info">
                        <span className="delivery-title">À domicile</span>
                        <span className="delivery-desc">Livré directement chez vous</span>
                      </div>
                    </label>

                    <label className={`delivery-type-card ${formData.deliveryType === 'bureau' ? 'selected' : ''}`}>
                      <input 
                        type="radio" 
                        name="deliveryType" 
                        value="bureau"
                        checked={formData.deliveryType === 'bureau'}
                        onChange={handleChange}
                      />
                      <Building size={20} className="delivery-icon" />
                      <div className="delivery-info">
                        <span className="delivery-title">Au bureau / Stop desk</span>
                        <span className="delivery-desc">Livré sur votre lieu de travail</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label>Adresse détaillée</label>
                  <textarea 
                    name="address"
                    placeholder="Quartier, rue, bâtiment, étage..." 
                    required 
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label>Remarque pour le livreur (Optionnel)</label>
                  <textarea 
                    name="notes"
                    placeholder="Instructions spéciales de livraison..." 
                    rows="2"
                    value={formData.notes}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary submit-order-btn">
                  <CheckCircle size={20} />
                  Confirmer la Commande
                </button>
              </form>
            </div>
          </div>

          {/* Résumé de la commande */}
          <div className="checkout-summary-container">
            <div className="checkout-card summary-card">
              <h2>Résumé de la commande</h2>
              
              <div className="summary-items">
                {cartItems.map(item => (
                  <div key={item.id} className="summary-item">
                    <div className="summary-item-img-container">
                      <img src={item.image} alt={item.name} />
                      <span className="summary-item-qty">{item.quantity}</span>
                    </div>
                    <div className="summary-item-info">
                      <h4>{item.name}</h4>
                      <span>{(item.price * item.quantity).toLocaleString('fr-DZ')} DA</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-totals">
                <div className="summary-row">
                  <span>Sous-total</span>
                  <span>{cartTotal.toLocaleString('fr-DZ')} DA</span>
                </div>
                <div className="summary-row">
                  <span>Frais de livraison</span>
                  <span>{deliveryFee === 0 ? 'Gratuite' : `${deliveryFee} DA`}</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total-row">
                  <span>Total à payer</span>
                  <span>{finalTotal.toLocaleString('fr-DZ')} DA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
