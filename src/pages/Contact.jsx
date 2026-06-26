import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulation de l'envoi du message
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="container">
          <h1>Contactez-<span>Nous</span></h1>
          <p>Nous sommes là pour répondre à toutes vos questions et vous accompagner.</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-grid">
          {/* Informations de contact */}
          <div className="contact-info">
            <h2>Restons en contact</h2>
            <p className="contact-intro">
              Que ce soit pour une question sur une commande, un partenariat ou simplement pour nous faire un retour, notre équipe est à votre disposition.
            </p>

            <div className="info-cards">
              <div className="info-card">
                <div className="icon-wrapper">
                  <Phone size={24} />
                </div>
                <div>
                  <h3>Téléphone</h3>
                  <p>+213 (0) 555 12 34 56</p>
                  <p>Lun - Sam, 9h à 18h</p>
                </div>
              </div>

              <div className="info-card">
                <div className="icon-wrapper">
                  <Mail size={24} />
                </div>
                <div>
                  <h3>Email</h3>
                  <p>contact@luxeacc.dz</p>
                  <p>Réponse sous 24h</p>
                </div>
              </div>

              <div className="info-card">
                <div className="icon-wrapper">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3>Adresse</h3>
                  <p>Centre Commercial Bab Ezzouar</p>
                  <p>Alger, Algérie</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="contact-form-container">
            <div className="contact-card">
              <h2>Envoyez-nous un message</h2>
              
              {isSubmitted ? (
                <div className="success-message animate-fade-in">
                  <MessageSquare size={48} className="success-icon" />
                  <h3>Message Envoyé !</h3>
                  <p>Merci de nous avoir contacté. Notre équipe vous répondra dans les plus brefs délais.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label>Nom complet</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Votre nom" 
                      required 
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Adresse email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Votre email" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Sujet</label>
                    <input 
                      type="text" 
                      name="subject"
                      placeholder="Sujet de votre message" 
                      required 
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Message</label>
                    <textarea 
                      name="message"
                      placeholder="Comment pouvons-nous vous aider ?" 
                      required 
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary submit-btn">
                    <Send size={18} />
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
