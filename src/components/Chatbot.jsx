import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import './Chatbot.css';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Bonjour ! Je suis l\'assistant LUXEACC. Que recherchez-vous aujourd\'hui ? (ex: montres, casquettes...)',
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const simulateAIResponse = (userMessage) => {
    const text = userMessage.toLowerCase();
    let responseText = "Je ne suis pas sûr de comprendre. Pourriez-vous reformuler ? Vous pouvez me demander des montres, des bijoux, des lunettes ou des casquettes !";
    let productLink = null;

    if (text.includes('bonjour') || text.includes('salut')) {
      responseText = "Bonjour ! Comment puis-je vous aider à parfaire votre style aujourd'hui ?";
    } else if (text.includes('montre')) {
      responseText = "Excellente idée ! Nous avons de magnifiques montres. Voici un lien direct pour les découvrir :";
      productLink = { url: '/shop?category=Montres', label: 'Voir nos Montres' };
    } else if (text.includes('casquette')) {
      responseText = "Nos casquettes sont très populaires en ce moment. Vous pouvez voir toute la collection ici :";
      productLink = { url: '/shop?category=Casquettes', label: 'Voir nos Casquettes' };
    } else if (text.includes('lunette') || text.includes('soleil')) {
      responseText = "Protégez vos yeux avec style. Découvrez notre sélection de lunettes :";
      productLink = { url: '/shop?category=Lunettes', label: 'Voir nos Lunettes' };
    } else if (text.includes('bijou') || text.includes('collier') || text.includes('bracelet')) {
      responseText = "L'élégance pure. Nos bijoux sont sélectionnés avec soin :";
      productLink = { url: '/shop?category=Bijoux', label: 'Voir nos Bijoux' };
    } else if (text.includes('livraison')) {
      responseText = "La livraison est gratuite pour toute commande supérieure à 15 000 DA. Sinon, elle coûte 800 DA.";
    }

    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: 'bot',
        text: responseText,
        link: productLink
      }]);
    }, 800);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text: input
    };

    setMessages(prev => [...prev, newMsg]);
    setInput('');
    simulateAIResponse(input);
  };

  return (
    <div className="chatbot-container">
      {/* Bouton d'ouverture */}
      <button 
        className={`chatbot-toggle ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label="Ouvrir l'assistant"
      >
        <MessageSquare size={24} />
      </button>

      {/* Fenêtre du Chatbot */}
      <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <div className="chatbot-avatar">
              <Bot size={20} />
            </div>
            <div>
              <h4>Assistant IA</h4>
              <span className="chatbot-status">En ligne</span>
            </div>
          </div>
          <button className="chatbot-close" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`chatbot-message-wrapper ${msg.sender}`}>
              {msg.sender === 'bot' && (
                <div className="message-avatar bot">
                  <Bot size={16} />
                </div>
              )}
              
              <div className={`chatbot-message ${msg.sender}`}>
                <p>{msg.text}</p>
                {msg.link && (
                  <Link 
                    to={msg.link.url} 
                    className="chatbot-link-btn"
                    onClick={() => setIsOpen(false)}
                  >
                    {msg.link.label} <ArrowRight size={16} />
                  </Link>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="message-avatar user">
                  <User size={16} />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder="Écrivez votre message..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" disabled={!input.trim()}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
