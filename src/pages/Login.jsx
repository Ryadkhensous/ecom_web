import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import './Login.css';

export default function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      if (register(formData.name, formData.email, formData.password)) {
        navigate('/profile');
      }
    } else {
      if (login(formData.email, formData.password)) {
        navigate('/profile');
      }
    }
  };

  return (
    <div className="login-page">
      <div className="container login-container">
        <div className="login-box animate-fade-in">
          <div className="login-header">
            <h2>{isRegistering ? 'Créer un compte' : 'Bon retour'}</h2>
            <p>
              {isRegistering 
                ? 'Rejoignez-nous pour une expérience premium.' 
                : 'Connectez-vous pour accéder à votre espace.'}
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {isRegistering && (
              <div className="form-group">
                <label>Nom complet</label>
                <div className="input-with-icon">
                  <UserIcon size={18} className="input-icon" />
                  <input 
                    type="text" 
                    placeholder="Jean Dupont" 
                    required 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Adresse Email</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input 
                  type="email" 
                  placeholder="exemple@email.com" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary login-submit-btn">
              {isRegistering ? 'Créer mon compte' : 'Se connecter'}
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="login-footer">
            <p>
              {isRegistering ? 'Déjà un compte ?' : 'Nouveau client ?'}
              <button 
                className="toggle-auth-btn" 
                onClick={() => setIsRegistering(!isRegistering)}
              >
                {isRegistering ? 'Se connecter' : 'Créer un compte'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
