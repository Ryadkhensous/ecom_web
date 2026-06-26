import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="hero-badge">Nouvelle Collection 2026</span>
          <h1 className="hero-title">L'Élégance à l'État Pur.</h1>
          <p className="hero-subtitle">
            Découvrez notre sélection exclusive de montres, casquettes, lunettes et bijoux pour parfaire votre style unique.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn-primary">
              Découvrir la boutique
              <ArrowRight size={20} />
            </Link>
            <Link to="/shop?category=Montres" className="btn-secondary">
              Voir les montres
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
