import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePermissions } from '@/hooks/usePermissions';
import type { UserRole } from '@/types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles 
}) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { hasAnyRole } = usePermissions();

  console.log('🔒 ProtectedRoute - Verificando acesso...');
  console.log('   isAuthenticated:', isAuthenticated);
  console.log('   isLoading:', isLoading);
  console.log('   user:', user);
  console.log('   allowedRoles:', allowedRoles);

  if (isLoading) {
    console.log('⏳ Ainda carregando...');
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log(' Não autenticado - redirecionando para /login');
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles) {
    const hasPermission = hasAnyRole(allowedRoles);
    console.log('   Verificando permissões...');
    console.log('   User role:', user?.role);
    console.log('   Allowed roles:', allowedRoles);
    console.log('   Has permission?', hasPermission);
    
    if (!hasPermission) {
      console.log('❌ Sem permissão - redirecionando para /dashboard');
      return <Navigate to="/dashboard" replace />;
    }
  }

  console.log('✅ Acesso permitido!');
  return <>{children}</>;
};