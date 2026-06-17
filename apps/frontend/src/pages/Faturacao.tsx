import { useState, useEffect } from 'react';
import { Search, Download, FileSpreadsheet, FileText, CheckCircle, Clock, XCircle, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Fatura, StatusFatura } from '@/types';
import { toast } from '@/hooks/use-toast';
import { faturasAPI } from '@/services/api';
import { exportToCSV, exportToExcel } from '@/lib/exportUtils';

const statusConfig: Record<StatusFatura, { label: string; variant: 'default' | 'secondary' | 'destructive'; icon: any }> = {
  PAGA: { label: 'Paga', variant: 'default', icon: CheckCircle },
  EMITIDA: { label: 'Emitida', variant: 'secondary', icon: Clock },
  CANCELADA: { label: 'Cancelada', variant: 'destructive', icon: XCircle },
};

const faturasColumns = [
  { key: 'invoiceNumber' as const, label: 'Número' },
  { key: 'saleId' as const, label: 'Venda' },
  { key: 'status' as const, label: 'Status' },
  { key: 'createdAt' as const, label: 'Data Emissão' },
];

export default function Faturacao() {
  console.log('🎯 Componente Faturacao renderizado');
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [faturas, setFaturas] = useState<Fatura[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    carregarFaturas();
  }, []);

  const carregarFaturas = async () => {
    console.log('📡 Carregando faturas...');
    
    try {
      setIsLoading(true);
      const data = await faturasAPI.listar();
      console.log('✅ Faturas carregadas:', data);
      setFaturas(data);
    } catch (error) {
      console.error('❌ Erro ao carregar faturas:', error);
      toast({
        title: 'Erro ao carregar faturas',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredFaturas = faturas.filter(f => {
    const matchSearch = f.invoiceNumber.toLowerCase().includes(search.toLowerCase()) || 
                       f.saleId.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || f.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPagas = filteredFaturas.filter(f => f.status === 'PAGA').length;
  const totalEmitidas = filteredFaturas.filter(f => f.status === 'EMITIDA').length;
  const totalCanceladas = filteredFaturas.filter(f => f.status === 'CANCELADA').length;

  const handleExportCSV = () => {
    const dataToExport = filteredFaturas.map(f => ({
      invoiceNumber: f.invoiceNumber,
      saleId: f.saleId,
      status: statusConfig[f.status].label,
      createdAt: new Date(f.createdAt).toLocaleDateString('pt-BR'),
    }));
    exportToCSV(dataToExport, `faturas_${new Date().toISOString().split('T')[0]}`, faturasColumns);
    toast({ title: 'Relatório CSV exportado!' });
  };

  const handleExportExcel = () => {
    const dataToExport = filteredFaturas.map(f => ({
      invoiceNumber: f.invoiceNumber,
      saleId: f.saleId,
      status: statusConfig[f.status].label,
      createdAt: new Date(f.createdAt).toLocaleDateString('pt-BR'),
    }));
    exportToExcel(dataToExport, `faturas_${new Date().toISOString().split('T')[0]}`, faturasColumns);
    toast({ title: 'Relatório Excel exportado!' });
  };

  if (isLoading) {
    return (
      <AppLayout title="Faturação">
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground">Carregando faturas...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Faturação">
      <div className="space-y-6">
        {/* KPIs de Faturas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Faturas Pagas</p>
              <p className="text-2xl font-bold text-foreground">{totalPagas}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Faturas Emitidas</p>
              <p className="text-2xl font-bold text-foreground">{totalEmitidas}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Faturas Canceladas</p>
              <p className="text-2xl font-bold text-destructive">{totalCanceladas}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabela de Faturas */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Faturas</CardTitle>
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
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Buscar faturas..." 
                  value={search} 
                  onChange={(e) => setSearch(e.target.value)} 
                  className="pl-9" 
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="PAGA">Paga</SelectItem>
                  <SelectItem value="EMITIDA">Emitida</SelectItem>
                  <SelectItem value="CANCELADA">Cancelada</SelectItem>
                </SelectContent>
              </Select>
              <div className="text-sm text-muted-foreground">
                {filteredFaturas.length} fatura(s) encontrada(s)
              </div>
            </div>

            {filteredFaturas.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Nenhuma fatura encontrada</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Número da Fatura</TableHead>
                    <TableHead>ID da Venda</TableHead>
                    <TableHead>Data de Emissão</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFaturas.map((fatura) => {
                    const config = statusConfig[fatura.status];
                    const StatusIcon = config.icon;

                    return (
                      <TableRow key={fatura.id}>
                        <TableCell className="font-medium">{fatura.invoiceNumber}</TableCell>
                        <TableCell className="font-mono text-xs">
                          {fatura.saleId.substring(0, 8)}...
                        </TableCell>
                        <TableCell>
                          {new Date(fatura.createdAt).toLocaleDateString('pt-BR')}
                        </TableCell>
                        <TableCell>
                          <Badge variant={config.variant}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {config.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Download className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Download className="h-4 w-4 mr-2" />
                                Download PDF
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                Ver Detalhes
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}