import React from 'react';
import { Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <main>
      <Hero />
      
      <section className="section features">
        <div className="container features-container">
          <div className="feature-item">
            <div className="feature-icon">
              <Truck size={48} color="var(--color-primary)" />
            </div>
            <h3>Livraison Rapide</h3>
            <p>Livraison gratuite à partir de 15 000 DA d'achat.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <ShieldCheck size={48} color="var(--color-primary)" />
            </div>
            <h3>Paiement Sécurisé</h3>
            <p>Transactions 100% sécurisées.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <RefreshCw size={48} color="var(--color-primary)" />
            </div>
            <h3>Retours Faciles</h3>
            <p>30 jours pour changer d'avis.</p>
          </div>
        </div>
      </section>

      <section className="section featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Produits Tendances</h2>
            <p className="section-subtitle">Découvrez notre sélection des meilleures ventes du moment.</p>
          </div>
          
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
