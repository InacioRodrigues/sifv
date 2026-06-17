import { useAuth } from '@/contexts/AuthContext';
import type { UserRole } from '@/types';

export const usePermissions = () => {
  const { user } = useAuth();

  const hasRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  const hasAnyRole = (roles: UserRole[]): boolean => {
    return roles.includes(user?.role as UserRole);
  };

  const isAdmin = (): boolean => {
    return user?.role === 'ADMIN'; 
  };

  const isVendedor = (): boolean => {
    return user?.role === 'VENDEDOR'; 
  };

  const canManageUsers = (): boolean => {
    return isAdmin();
  };

  const canViewInsights = (): boolean => {
    return isAdmin();
  };

  const canManageProducts = (): boolean => {
    return isAdmin();
  };

  const canViewSales = (): boolean => {
    return true; // Todos podem ver vendas
  };

  const canViewInvoices = (): boolean => {
    return true; // Todos podem ver faturas
  };

  return {
    user,
    hasRole,
    hasAnyRole,
    isAdmin,
    isVendedor,
    canManageUsers,
    canViewInsights,
    canManageProducts,
    canViewSales,
    canViewInvoices,
  };
};