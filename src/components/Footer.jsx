import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Share2, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>LUXE<span>ACC.</span></h3>
          <p className="footer-desc">
            Votre destination pour des accessoires premium. Nous sélectionnons avec soin les meilleures casquettes, montres, lunettes et bijoux pour vous.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon"><Globe size={20} /></a>
            <a href="#" className="social-icon"><MessageCircle size={20} /></a>
            <a href="#" className="social-icon"><Share2 size={20} /></a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Liens Rapides</h4>
          <ul className="footer-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/shop">Boutique</Link></li>
            <li><Link to="/about">À Propos</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Catégories</h4>
          <ul>
            <li><a href="/shop?category=Casquettes">Casquettes</a></li>
            <li><a href="/shop?category=Montres">Montres</a></li>
            <li><a href="/shop?category=Lunettes">Lunettes</a></li>
            <li><a href="/shop?category=Bijoux">Bijoux</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Newsletter</h4>
          <p className="footer-desc">Abonnez-vous pour recevoir nos dernières offres.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Votre email" required />
            <button type="submit"><Mail size={18} /></button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} LUXEACC. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
