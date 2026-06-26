import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, Package, LogOut, Settings, Heart } from 'lucide-react';
import './Profile.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Si l'utilisateur n'est pas connecté, le rediriger vers la page de login
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Fausses commandes pour la démonstration
  const mockOrders = [
    { id: 'CMD-2026-001', date: '15 Juin 2026', total: 29500, status: 'Livrée', items: 1 },
    { id: 'CMD-2026-042', date: '22 Juin 2026', total: 14500, status: 'En transit', items: 2 },
  ];

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Mon Espace Personnel</h1>
          <button className="btn-secondary logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            Se déconnecter
          </button>
        </div>

        <div className="profile-grid">
          {/* Sidebar / Informations Utilisateur */}
          <div className="profile-sidebar">
            <div className="profile-card user-info-card">
              <div className="user-avatar-large">
                <User size={48} />
              </div>
              <h2>{user.name}</h2>
              <p className="user-email">
                <Mail size={16} /> {user.email}
              </p>
              <p className="user-join-date">
                <Calendar size={16} /> Membre depuis {new Date(user.joinDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
              </p>
            </div>

            <div className="profile-nav">
              <button className="profile-nav-item active">
                <Package size={20} /> Mes Commandes
              </button>
              <button className="profile-nav-item">
                <Heart size={20} /> Mes Favoris
              </button>
              <button className="profile-nav-item">
                <Settings size={20} /> Paramètres
              </button>
            </div>
          </div>

          {/* Contenu Principal / Historique des commandes */}
          <div className="profile-content">
            <div className="profile-card">
              <h3 className="card-title">Historique des Commandes</h3>
              
              <div className="orders-list">
                {mockOrders.map(order => (
                  <div key={order.id} className="order-item">
                    <div className="order-header">
                      <div>
                        <h4>Commande #{order.id}</h4>
                        <span className="order-date">{order.date}</span>
                      </div>
                      <span className={`order-status ${order.status === 'Livrée' ? 'status-success' : 'status-pending'}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="order-footer">
                      <span className="order-items-count">{order.items} article(s)</span>
                      <span className="order-total">{order.total.toLocaleString('fr-DZ')} DA</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
