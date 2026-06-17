import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User, LoginCredentials } from '@/types';
import { authAPI } from '@/services/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Verificar sessão ao carregar
  useEffect(() => {
    console.log('🔍 Verificando sessão existente...');
    
    const storedUser = localStorage.getItem('auth_user');
    const token = localStorage.getItem('auth_token');
    
    if (storedUser && token) {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log('✅ Sessão encontrada:', parsedUser.email);
        setUser(parsedUser);
      } catch (error) {
        console.error('❌ Erro ao parsear usuário do localStorage:', error);
        localStorage.removeItem('auth_user');
        localStorage.removeItem('auth_token');
      }
    } else {
      console.log('ℹ️ Nenhuma sessão encontrada');
    }
    
    setIsLoading(false);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    console.log('🔐 Iniciando processo de login...');
    setIsLoading(true);
    
    try {
      // Chamada real à API
      const response = await authAPI.login(credentials);
      
      console.log('💾 Salvando token e usuário no localStorage...');
      
      // Salvar token e usuário
      localStorage.setItem('auth_token', response.accessToken);
      localStorage.setItem('auth_user', JSON.stringify(response.user));
      
      console.log('✅ Login bem-sucedido! Usuário:', response.user.name);
      
      setUser(response.user);
    } catch (error) {
      console.error('❌ Erro no login:', error);
      throw error; // Propagar erro para o componente Login
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    console.log('🚪 Fazendo logout...');
    await authAPI.logout();
    setUser(null);
    console.log('✅ Logout concluído');
  }, []);

  const updateUser = useCallback((updatedUser: User) => {
    console.log('🔄 Atualizando usuário:', updatedUser.name);
    setUser(updatedUser);
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        updateUser,
      }}
    >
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