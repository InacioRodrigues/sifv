import { useState, useEffect } from 'react';
import { Search, Plus, MoreHorizontal, FileSpreadsheet, FileText, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { SaleFormModal } from '@/components/modals';
import { Venda } from '@/types';
import { toast } from '@/hooks/use-toast';
import { vendasAPI } from '@/services/api';
import { exportToCSV, exportToExcel } from '@/lib/exportUtils';

const vendasColumns = [
  { key: 'id' as const, label: 'ID' },
  { key: 'clientId' as const, label: 'Cliente' },
  { key: 'total' as const, label: 'Total' },
  { key: 'createdAt' as const, label: 'Data' },
];

export default function Vendas() {
  console.log('🎯 Componente Vendas renderizado');
  
  const [search, setSearch] = useState('');
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    carregarVendas();
  }, []);

  const carregarVendas = async () => {
    console.log('📡 Carregando vendas...');
    
    try {
      setIsLoading(true);
      const data = await vendasAPI.listar();
      console.log('✅ Vendas carregadas:', data);
      setVendas(data);
    } catch (error) {
      console.error('❌ Erro ao carregar vendas:', error);
      toast({
        title: 'Erro ao carregar vendas',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredVendas = vendas.filter(v => 
    v.id.toLowerCase().includes(search.toLowerCase()) ||
    v.clientId?.toLowerCase().includes(search.toLowerCase())
  );

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

  const handleNew = () => {
    setModalOpen(true);
  };

  const handleSave = async (data: { clientId?: string; items: { productId: string; quantity: number }[] }) => {
    console.log('💾 Salvando venda:', data);
    
    try {
      await vendasAPI.criar(data);
      toast({ title: 'Venda criada com sucesso!' });
      await carregarVendas();
    } catch (error) {
      console.error('❌ Erro ao criar venda:', error);
      toast({
        title: 'Erro ao criar venda',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    }
  };

  const handleExportCSV = () => {
    const dataToExport = filteredVendas.map(v => ({
      id: v.id,
      clientId: v.clientId || 'Sem cliente',
      total: formatCurrency(v.total),
      createdAt: new Date(v.createdAt).toLocaleDateString('pt-AO'),
    }));
    exportToCSV(dataToExport, `vendas_${new Date().toISOString().split('T')[0]}`, vendasColumns);
    toast({ title: 'Relatório CSV exportado!' });
  };

  const handleExportExcel = () => {
    const dataToExport = filteredVendas.map(v => ({
      id: v.id,
      clientId: v.clientId || 'Sem cliente',
      total: formatCurrency(v.total),
      createdAt: new Date(v.createdAt).toLocaleDateString('pt-AO'),
    }));
    exportToExcel(dataToExport, `vendas_${new Date().toISOString().split('T')[0]}`, vendasColumns);
    toast({ title: 'Relatório Excel exportado!' });
  };

  if (isLoading) {
    return (
      <AppLayout title="Vendas">
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground">Carregando vendas...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Vendas">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Histórico de Vendas</CardTitle>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleExportCSV}>
                  <FileText className="h-4 w-4 mr-2" />
                  Exportar CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportExcel}>
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Exportar Excel
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button onClick={handleNew}>
              <Plus className="h-4 w-4 mr-2" />
              Nova Venda
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar vendas..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                className="pl-9" 
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredVendas.length} venda(s) encontrada(s)
            </div>
          </div>

          {filteredVendas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma venda encontrada</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Itens</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVendas.map((venda) => (
                  <TableRow key={venda.id}>
                    <TableCell className="font-medium font-mono text-xs">
                      {venda.id.substring(0, 8)}...
                    </TableCell>
                    <TableCell>{venda.clientId || 'Sem cliente'}</TableCell>
                    <TableCell className="font-semibold">
                      {formatCurrency(venda.total)}
                    </TableCell>
                    <TableCell>
                      {new Date(venda.createdAt).toLocaleDateString('pt-AO')}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {venda.items?.length || 0} item(ns)
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                          <DropdownMenuItem>Ver Fatura</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      <SaleFormModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        onSave={handleSave} 
      />
    </AppLayout>
  );
}