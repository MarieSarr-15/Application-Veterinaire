
import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'administrateur' | 'veterinaire' | 'receptionniste';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  nom: string;
  prenom: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Données d'exemple pour la démonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@vetoccare.com',
    role: 'administrateur',
    nom: 'Admin',
    prenom: 'Système'
  },
  {
    id: '2',
    email: 'dr.martin@vetoccare.com',
    role: 'veterinaire',
    nom: 'Martin',
    prenom: 'Dr. Pierre'
  },
  {
    id: '3',
    email: 'reception@vetoccare.com',
    role: 'receptionniste',
    nom: 'Dubois',
    prenom: 'Marie'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('vetoCareUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulation d'une authentification
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser && password === 'password') {
      setUser(foundUser);
      localStorage.setItem('vetoCareUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vetoCareUser');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
