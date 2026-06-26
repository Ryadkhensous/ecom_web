import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import './OrderSuccess.css';

export default function OrderSuccess() {
  return (
    <div className="success-page">
      <div className="container">
        <div className="success-card animate-fade-in">
          <div className="success-icon">
            <CheckCircle size={80} />
          </div>
          
          <h1>Commande Validée !</h1>
          <p className="success-message">
            Merci pour votre confiance. Votre commande a été enregistrée avec succès.
          </p>
          
          <div className="success-details">
            <p>
              Notre équipe vous contactera très prochainement sur votre numéro de téléphone pour confirmer la livraison.
            </p>
            <p className="payment-reminder">
              Rappel : Le paiement se fera en espèces à la livraison.
            </p>
          </div>

          <div className="success-actions">
            <Link to="/profile" className="btn-secondary">
              Voir mes commandes
            </Link>
            <Link to="/shop" className="btn-primary">
              Continuer mes achats <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
