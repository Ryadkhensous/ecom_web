import React from 'react';
import { ShieldCheck, Truck, Star, Clock } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="container">
          <h1>À Propos de <span>LUXEACC.</span></h1>
          <p>L'élégance à portée de main. Découvrez notre passion pour les accessoires de qualité supérieure.</p>
        </div>
      </div>

      <div className="container">
        {/* Histoire de la marque */}
        <div className="about-story">
          <div className="story-content">
            <h2>Notre Histoire</h2>
            <p>
              Née de la passion pour l'horlogerie et les accessoires de mode, LUXEACC. s'est donnée pour mission de rendre le luxe accessible à tous. Nous sélectionnons méticuleusement chaque pièce de notre collection pour vous offrir des articles qui allient design intemporel et qualité irréprochable.
            </p>
            <p>
              Basée en Algérie, notre équipe travaille chaque jour pour dénicher les meilleures tendances et vous proposer une expérience d'achat unique, sécurisée et rapide.
            </p>
          </div>
          <div className="story-image">
            <img 
              src="https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80&w=800" 
              alt="Notre collection de montres" 
            />
          </div>
        </div>

        {/* Nos Valeurs */}
        <div className="about-values">
          <h2 className="text-center">Pourquoi nous choisir ?</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <ShieldCheck size={32} />
              </div>
              <h3>Qualité Garantie</h3>
              <p>Chaque article est rigoureusement contrôlé avant expédition pour vous assurer une qualité premium.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Truck size={32} />
              </div>
              <h3>Livraison Rapide</h3>
              <p>Nous livrons sur les 58 wilayas d'Algérie avec possibilité de paiement à la livraison.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Star size={32} />
              </div>
              <h3>Design Exclusif</h3>
              <p>Nos collections sont pensées pour vous démarquer. Des accessoires qui soulignent votre personnalité.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Clock size={32} />
              </div>
              <h3>Service Client</h3>
              <p>Notre équipe est disponible 7j/7 pour répondre à vos questions et vous accompagner.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
