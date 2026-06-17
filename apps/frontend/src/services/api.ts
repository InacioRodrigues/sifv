const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

import type { 
  AuthResponse, 
  Fatura, 
  KPIData, 
  LoginCredentials, 
  Produto, 
  ProdutoMaisVendido, 
  User,
  UserRole,
  Venda,
} from '@/types';

// ============================================
// UTILITÁRIOS
// ============================================

const getAuthHeaders = (): HeadersInit => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
    }
    
    const error = await response.json().catch(() => ({ 
      message: `Erro ${response.status}` 
    }));
    
    throw new Error(error.message || `Erro ${response.status}`);
  }
  
  return response.json();
};

// ============================================
// AUTENTICAÇÃO
// ============================================

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    console.log('🔐 Tentando login com:', credentials.email);
    
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.senha,
      }),
    });
    
    console.log(' Status da resposta:', response.status);
    
    const data: any = await handleResponse(response);
    console.log('✅ Resposta do backend:', data);
    
    // ✅ Normalizar resposta (backend pode retornar access_token ou accessToken)
    const normalizedData: AuthResponse = {
      accessToken: data.accessToken || data.access_token,
      user: data.user,
    };
    
    console.log('✅ Dados normalizados:', normalizedData);
    
    return normalizedData;
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  },
};

// ============================================
// USUÁRIOS
// ============================================

export const usuariosAPI = {
  listar: async (): Promise<User[]> => {
    console.log('📡 GET /users');
    const response = await fetch(`${API_BASE_URL}/users`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<User[]>(response);
  },

  criar: async (data: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
  }): Promise<User> => {
    console.log('📡 POST /users', data);
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<User>(response);
  },

  atualizar: async (id: string, data: Partial<User>): Promise<User> => {
    console.log('📡 PUT /users/' + id);
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        email: data.email,
        name: data.name,
        role: data.role,
      }),
    });
    return handleResponse<User>(response);
  },

  remover: async (id: string): Promise<void> => {
    console.log('📡 DELETE /users/' + id);
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse<void>(response);
  },

  alternarStatus: async (id: string): Promise<User> => {
    console.log('PATCH /users/' + id + '/toggle-status');
    const response = await fetch(`${API_BASE_URL}/users/${id}/toggle-status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
    });
    return handleResponse<User>(response);
  },
};

// ============================================
// PRODUTOS
// ============================================

export const produtosAPI = {
  listar: async (): Promise<Produto[]> => {
    console.log('📡 GET /products');
    const response = await fetch(`${API_BASE_URL}/products`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Produto[]>(response);
  },

  buscarPorId: async (id: string): Promise<Produto> => {
    console.log('📡 GET /products/' + id);
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Produto>(response);
  },

  criar: async (data: {
    name: string;
    description?: string;
    price: number;
    stock: number;
    minStock?: number;
  }): Promise<Produto> => {
    console.log('📡 POST /products', data);
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<Produto>(response);
  },

  atualizar: async (id: string, data: Partial<Produto>): Promise<Produto> => {
    console.log('📡 PUT /products/' + id);
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        minStock: data.minStock,
      }),
    });
    return handleResponse<Produto>(response);
  },

  remover: async (id: string): Promise<void> => {
    console.log('📡 DELETE /products/' + id);
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse<void>(response);
  },
};

export const vendasAPI = {
  listar: async (): Promise<Venda[]> => {
    console.log('📡 GET /sales');
    const response = await fetch(`${API_BASE_URL}/sales`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Venda[]>(response);
  },

  buscarPorId: async (id: string): Promise<Venda> => {
    console.log('📡 GET /sales/' + id);
    const response = await fetch(`${API_BASE_URL}/sales/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Venda>(response);
  },

  criar: async (data: {
    clientId?: string;
    items: {
      productId: string;
      quantity: number;
    }[];
  }): Promise<{ sale: Venda; invoice: Fatura }> => {
    console.log('📡 POST /sales', data);
    const response = await fetch(`${API_BASE_URL}/sales`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<{ sale: Venda; invoice: Fatura }>(response);
  },
};

// ============================================
// FATURAS
// ============================================

export const faturasAPI = {
  listar: async (): Promise<Fatura[]> => {
    console.log('📡 GET /invoices');
    const response = await fetch(`${API_BASE_URL}/invoices`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Fatura[]>(response);
  },

  buscarPorId: async (id: string): Promise<Fatura> => {
    console.log('📡 GET /invoices/' + id);
    const response = await fetch(`${API_BASE_URL}/invoices/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<Fatura>(response);
  },
};

// ============================================
// DASHBOARD
// ============================================

export const dashboardAPI = {
  getKPIs: async (): Promise<KPIData> => {
    console.log('📡 GET /dashboard/kpis');
    
    // Buscar dados de múltiplas fontes
    const [products, users, sales] = await Promise.all([
      produtosAPI.listar(),
      usuariosAPI.listar(),
      vendasAPI.listar(),
    ]);

    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const lowStockProducts = products.filter(p => p.stock <= p.minStock).length;

    return {
      totalProducts: products.length,
      totalUsers: users.length,
      totalSales: sales.length,
      totalRevenue,
      totalInvoices: sales.length, // Cada venda gera uma fatura
      lowStockProducts,
    };
  },

  getTopProducts: async (): Promise<ProdutoMaisVendido[]> => {
    console.log('📡 GET /sales/analysis');
    const response = await fetch(`${API_BASE_URL}/sales/analysis`, {
      headers: getAuthHeaders(),
    });
    const data = await handleResponse<{
      totalSales: number;
      totalRevenue: number;
      topProducts: ProdutoMaisVendido[];
    }>(response);
    
    return data.topProducts;
  },
};