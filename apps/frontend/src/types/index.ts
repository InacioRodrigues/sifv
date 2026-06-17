
export type UserRole = 'ADMIN' | 'VENDEDOR'; 

export interface User {
  id: string;
  email: string;
  name: string;    
  role: UserRole;
  isActive: boolean;  
  createdAt: string;   
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

// Dashboard
export interface KPIData {
  receita: number;
  receitaVariacao: number;
  vendasDia: number;
  vendasDiaVariacao: number;
  vendasMes: number;
  vendasMesVariacao: number;
  faturasEmitidas: number;
  faturasVariacao: number;
  alertasEstoque: number;
  clientesAtivos: number;
}

export interface VendaPorPeriodo {
  periodo: string;
  valor: number;
}

export interface ProdutoMaisVendido {
  nome: string;
  quantidade: number;
  valor: number;
}

// Vendas
export type StatusVenda = 'concluida' | 'pendente' | 'cancelada';

export interface Venda {
  id: string;
  numero: string;
  cliente: string;
  vendedor: string;
  data: string;
  valor: number;
  status: StatusVenda;
  itens: ItemVenda[];
}

export interface ItemVenda {
  produtoId: string;
  nome: string;
  quantidade: number;
  precoUnitario: number;
  total: number;
}

// Estoque
export interface Produto {
  id: string;
  name: string;           
  description?: string;   
  price: number;          
  stock: number;      
  minStock: number;       
  createdAt: string;
  updatedAt: string;
}

// Faturação
export type StatusFatura = 'EMITIDA' | 'CANCELADA' | 'PAGA';

export interface Fatura {
  id: string;
  invoiceNumber: string;
  saleId: string;
  status: StatusFatura;
  createdAt: string;
  updatedAt: string;
}

export interface ItemVenda {
  id?: string;
  productId: string;
  quantity: number;
  price: number;
  saleId?: string;
}

export interface Venda {
  id: string;
  clientId?: string;
  total: number;
  items: ItemVenda[];
  createdAt: string;
  updatedAt: string;
  invoice?: Fatura;
}

// Insights IA
export interface InsightIA {
  id: string;
  tipo: 'venda' | 'estoque' | 'cliente' | 'promocao';
  titulo: string;
  descricao: string;
  impacto: 'alto' | 'medio' | 'baixo';
  acao?: string;
  dados?: Record<string, unknown>;
}

export interface SugestaoReposicao {
  produtoId: string;
  nome: string;
  quantidadeAtual: number;
  quantidadeSugerida: number;
  urgencia: 'critica' | 'alta' | 'media' | 'baixa';
  motivo: string;
}
