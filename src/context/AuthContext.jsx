import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Charger l'utilisateur depuis le localStorage au démarrage
  useEffect(() => {
    const savedUser = localStorage.getItem('luxeacc_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    // Simulation simple : si l'email n'est pas vide, on connecte l'utilisateur
    // Dans la réalité, cela ferait un appel API sécurisé
    const mockUser = {
      id: Date.now(),
      name: email.split('@')[0].replace('.', ' '),
      email: email,
      joinDate: new Date().toISOString()
    };
    
    setUser(mockUser);
    localStorage.setItem('luxeacc_user', JSON.stringify(mockUser));
    return true; // Connexion réussie
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('luxeacc_user');
  };

  const register = (name, email, password) => {
    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      joinDate: new Date().toISOString()
    };
    
    setUser(newUser);
    localStorage.setItem('luxeacc_user', JSON.stringify(newUser));
    return true; // Inscription réussie
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
