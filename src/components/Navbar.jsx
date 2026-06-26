import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, User, Search, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { cartCount } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <div className="navbar-logo">
          <Link to="/">
            <h2>LUXE<span>ACC.</span></h2>
          </Link>
        </div>

        <nav className="navbar-nav">
          <Link to="/">Accueil</Link>
          <Link to="/shop">Boutique</Link>
          <Link to="/about">À Propos</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="navbar-actions">
          <div className="action-group">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="icon-btn" aria-label="Recherche"><Search size={20} /></button>
          </div>

          <div className="navbar-divider"></div>

          <div className="action-group">
            <Link to={user ? "/profile" : "/login"} className="icon-btn" aria-label="Profil utilisateur">
              <User size={20} />
            </Link>
            <Link to="/cart" className="cart-btn" aria-label="Panier">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>

          <button className="icon-btn mobile-menu"><Menu size={24} /></button>
        </div>
      </div>
    </header>
  );
}
