import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './Shop.css';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('Toutes');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category && categories.includes(category)) {
      setActiveCategory(category);
    }
  }, [location]);

  const filteredProducts = activeCategory === 'Toutes' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="container">
          <h1 className="shop-title">Boutique</h1>
          <p className="shop-subtitle">Trouvez l'accessoire parfait pour compléter votre look.</p>
        </div>
      </div>
      
      <div className="container shop-container">
        <aside className="shop-sidebar">
          <h3>Catégories</h3>
          <ul className="category-list">
            {categories.map(category => (
              <li key={category}>
                <button 
                  className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main className="shop-main">
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
            {filteredProducts.length === 0 && (
              <p className="no-products">Aucun produit trouvé dans cette catégorie.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
