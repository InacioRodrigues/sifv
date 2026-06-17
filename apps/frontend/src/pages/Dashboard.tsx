import { useEffect, useState } from 'react';
import { TrendingUp, DollarSign, ShoppingCart, FileText, AlertTriangle, Users, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AppLayout } from '@/components/layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardAPI } from '@/services/api';
import type { KPIData, ProdutoMaisVendido } from '@/types';
import { Loader2 } from 'lucide-react';
import { Coins } from 'lucide-react';

const formatCurrency = (value: number) => 
  new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

function KPICard({ title, value, icon: Icon, format = 'number', loading = false }: {
  title: string;
  value: number;
  icon: React.ElementType;
  format?: 'number' | 'currency';
  loading?: boolean;
}) {
  const displayValue = format === 'currency' ? formatCurrency(value) : value.toLocaleString('pt-BR');

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            {loading ? (
              <Loader2 className="h-6 w-6 animate-spin mt-2 text-muted-foreground" />
            ) : (
              <p className="text-2xl font-bold text-foreground mt-1">{displayValue}</p>
            )}
          </div>
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const [kpis, setKpis] = useState<KPIData | null>(null);
  const [topProducts, setTopProducts] = useState<ProdutoMaisVendido[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    console.log('📊 Carregando dados do dashboard...');
    
    try {
      setIsLoading(true);
      
      const [kpisData, productsData] = await Promise.all([
        dashboardAPI.getKPIs(),
        dashboardAPI.getTopProducts(),
      ]);
      
      console.log('✅ KPIs carregados:', kpisData);
      console.log('✅ Top produtos carregados:', productsData);
      
      setKpis(kpisData);
      setTopProducts(productsData);
    } catch (error) {
      console.error('❌ Erro ao carregar dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout title="Dashboard">
      <div className="space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard 
            title="Receita Total" 
            value={kpis?.totalRevenue || 0} 
            icon={Coins}
            format="currency" 
            loading={isLoading}
          />
          <KPICard 
            title="Total de Vendas" 
            value={kpis?.totalSales || 0} 
            icon={ShoppingCart} 
            loading={isLoading}
          />
          <KPICard 
            title="Faturas Emitidas" 
            value={kpis?.totalInvoices || 0} 
            icon={FileText} 
            loading={isLoading}
          />
          <KPICard 
            title="Alertas Estoque" 
            value={kpis?.lowStockProducts || 0} 
            icon={AlertTriangle} 
            loading={isLoading}
          />
        </div>

        {/* Segunda linha de KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <KPICard 
            title="Total de Produtos" 
            value={kpis?.totalProducts || 0} 
            icon={Package} 
            loading={isLoading}
          />
          <KPICard 
            title="Total de Usuários" 
            value={kpis?.totalUsers || 0} 
            icon={Users} 
            loading={isLoading}
          />
        </div>

        {/* Gráfico de Produtos Mais Vendidos */}
        <Card>
          <CardHeader>
            <CardTitle>Produtos Mais Vendidos</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="h-72 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : topProducts.length === 0 ? (
              <div className="h-72 flex items-center justify-center text-muted-foreground">
                Nenhuma venda registrada ainda
              </div>
            ) : (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topProducts} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" className="text-xs" />
                    <YAxis dataKey="name" type="category" className="text-xs" width={120} />
                    <Tooltip formatter={(v: number) => v.toLocaleString()} />
                    <Bar dataKey="quantity" fill="hsl(var(--primary))" radius={4} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}