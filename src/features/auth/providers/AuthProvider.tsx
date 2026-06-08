
'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authApi } from '../api/auth.api';
import type { StoredAuthData } from '../types/auth.types';

interface AuthContextType {
  authData: StoredAuthData | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: StoredAuthData) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authData, setAuthData] = useState<StoredAuthData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const data = authApi.getAuthData();
    setAuthData(data);
    setIsLoading(false);
  }, []);

  const login = (data: StoredAuthData) => {
    authApi.storeAuthData(data as any); // Cast needed because StoredAuthData is a subset
    setAuthData(data);
  };

  const logout = () => {
    authApi.clearAuthData();
    setAuthData(null);
  };

  return (
    <AuthContext.Provider value={{ authData, isLoading, isAuthenticated: !!authData, login, logout }}>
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
