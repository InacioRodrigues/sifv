import type { 
  User, 
  KPIData, 
  Venda, 
  Produto, 
  Fatura, 
  VendaPorPeriodo, 
  ProdutoMaisVendido,
  InsightIA,
  SugestaoReposicao 
} from '@/types';

// ============================================
// DADOS MOCK PARA DESENVOLVIMENTO
// ============================================

export const mockVendasPorPeriodo: VendaPorPeriodo[] = [
  { periodo: 'Jan', valor: 12500 },
  { periodo: 'Fev', valor: 15800 },
  { periodo: 'Mar', valor: 14200 },
  { periodo: 'Abr', valor: 18500 },
  { periodo: 'Mai', valor: 21000 },
  { periodo: 'Jun', valor: 19800 },
  { periodo: 'Jul', valor: 23500 },
  { periodo: 'Ago', valor: 22100 },
  { periodo: 'Set', valor: 25800 },
  { periodo: 'Out', valor: 24500 },
  { periodo: 'Nov', valor: 28900 },
  { periodo: 'Dez', valor: 32150 },
];

export const mockProdutosMaisVendidos: ProdutoMaisVendido[] = [
  { nome: 'Notebook Dell', quantidade: 145, valor: 435000 },
  { nome: 'iPhone 15', quantidade: 132, valor: 660000 },
  { nome: 'Monitor LG 27"', quantidade: 98, valor: 147000 },
  { nome: 'Teclado Mecânico', quantidade: 87, valor: 26100 },
  { nome: 'Mouse Gamer', quantidade: 76, valor: 15200 },
];


export const mockFaturas: Fatura[] = [
  { id: '1', numero: 'FAT-2024-001', cliente: 'Tech Solutions Ltda', data: '2024-12-27', dataVencimento: '2024-01-27', valor: 15890.00, status: 'paga', vendaId: '1' },
  { id: '2', numero: 'FAT-2024-002', cliente: 'Escritório ABC', data: '2024-12-27', dataVencimento: '2024-01-27', valor: 8750.00, status: 'pendente', vendaId: '2' },
  { id: '3', numero: 'FAT-2024-003', cliente: 'Startup Inovação', data: '2024-12-26', dataVencimento: '2024-01-26', valor: 32500.00, status: 'paga', vendaId: '3' },
  { id: '4', numero: 'FAT-2024-004', cliente: 'Empresa Delta', data: '2024-12-20', dataVencimento: '2024-12-25', valor: 12300.00, status: 'vencida' },
  { id: '5', numero: 'FAT-2024-005', cliente: 'Consultoria XYZ', data: '2024-12-18', dataVencimento: '2024-01-18', valor: 4200.00, status: 'cancelada', vendaId: '4' },
];

export const mockInsights: InsightIA[] = [
  {
    id: '1',
    tipo: 'venda',
    titulo: 'Pico de vendas às sextas-feiras',
    descricao: 'Identificamos que 35% das vendas ocorrem às sextas-feiras. Considere aumentar o estoque de produtos populares neste dia.',
    impacto: 'alto',
    acao: 'Preparar estoque extra para sextas',
  },
  {
    id: '2',
    tipo: 'estoque',
    titulo: 'Teclados em baixa crítica',
    descricao: 'O estoque de Teclados Mecânicos está 80% abaixo do mínimo. Ruptura prevista em 3 dias.',
    impacto: 'alto',
    acao: 'Solicitar reposição urgente',
  },
  {
    id: '3',
    tipo: 'cliente',
    titulo: 'Clientes inativos há 30 dias',
    descricao: '12 clientes não compraram no último mês. Uma campanha de reativação pode recuperar até R$ 45.000 em vendas.',
    impacto: 'medio',
    acao: 'Enviar campanha de e-mail marketing',
  },
  {
    id: '4',
    tipo: 'promocao',
    titulo: 'Oportunidade: Bundle de Periféricos',
    descricao: 'Clientes que compram teclado têm 65% de chance de comprar mouse. Sugira um combo com desconto.',
    impacto: 'medio',
    acao: 'Criar promoção de bundle',
  },
];

export const mockSugestoesReposicao: SugestaoReposicao[] = [
  { produtoId: '5', nome: 'Teclado Mecânico RGB', quantidadeAtual: 3, quantidadeSugerida: 50, urgencia: 'critica', motivo: 'Estoque abaixo do mínimo, alta demanda' },
  { produtoId: '8', nome: 'Webcam Full HD', quantidadeAtual: 0, quantidadeSugerida: 25, urgencia: 'critica', motivo: 'Sem estoque disponível' },
  { produtoId: '7', nome: 'HD Externo 2TB', quantidadeAtual: 5, quantidadeSugerida: 30, urgencia: 'alta', motivo: 'Estoque abaixo do mínimo' },
  { produtoId: '3', nome: 'iPhone 15 Pro', quantidadeAtual: 8, quantidadeSugerida: 20, urgencia: 'media', motivo: 'Próximo do estoque mínimo, alta saída' },
];
