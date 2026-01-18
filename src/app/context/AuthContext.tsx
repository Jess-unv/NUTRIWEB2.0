import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  nombreUsuario: string;
  celular: string;
  rol: 'admin' | 'nutriologo';
  tarifa?: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Datos mock de usuarios
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    email: 'admin@nutricion.com',
    password: 'admin123',
    nombre: 'Admin',
    apellido: 'Principal',
    nombreUsuario: 'admin',
    celular: '5551234567',
    rol: 'admin'
  },
  {
    id: '2',
    email: 'maria@nutricion.com',
    password: 'nutri123',
    nombre: 'María',
    apellido: 'González',
    nombreUsuario: 'mariag',
    celular: '5559876543',
    rol: 'nutriologo',
    tarifa: 500
  },
  {
    id: '3',
    email: 'carlos@nutricion.com',
    password: 'nutri123',
    nombre: 'Carlos',
    apellido: 'Ramírez',
    nombreUsuario: 'carlosr',
    celular: '5551122334',
    rol: 'nutriologo',
    tarifa: 600
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): boolean => {
    const foundUser = mockUsers.find(
      u => u.email === email && u.password === password
    );
    
    if (foundUser) {
      const { password: _, ...userData } = foundUser;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  // Restore user from localStorage on mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
