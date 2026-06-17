import { useState, useEffect } from 'react';
import { Search, Plus, AlertTriangle, MoreHorizontal, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ProductFormModal } from '@/components/modals';
import { Produto } from '@/types';
import { toast } from '@/hooks/use-toast';
import { produtosAPI } from '@/services/api';

export default function Estoque() {
  console.log('🎯 Componente Estoque renderizado');
  
  const [search, setSearch] = useState('');
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Produto | null>(null);

  // Carregar produtos ao montar o componente
  useEffect(() => {
    console.log('🔄 useEffect disparado - carregando produtos');
    carregarProdutos();
  }, []);

  const carregarProdutos = async () => {
    console.log('📡 Iniciando carregamento de produtos...');
    
    try {
      setIsLoading(true);
      const data = await produtosAPI.listar();
      console.log('✅ Produtos carregados da API:', data);
      setProdutos(data);
    } catch (error) {
      console.error('❌ Erro ao carregar produtos:', error);
      toast({
        title: 'Erro ao carregar produtos',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProdutos = produtos.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

  const handleNew = () => {
    console.log('➕ Abrindo modal para novo produto');
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEdit = (product: Produto) => {
    console.log('✏️ Editando produto:', product.name);
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSave = async (data: Partial<Produto> & { password?: string }) => {
    console.log('💾 Salvando produto:', data);
    
    try {
      if (data.id) {
        // Atualizar produto existente
        console.log('🔄 Atualizando produto existente:', data.id);
        await produtosAPI.atualizar(data.id, data);
        toast({ title: 'Produto atualizado com sucesso!' });
      } else {
        // Criar novo produto
        console.log('➕ Criando novo produto');
        
        await produtosAPI.criar({
          name: data.name!,
          description: data.description,
          price: data.price!,
          stock: data.stock!,
          minStock: data.minStock,
        });
        toast({ title: 'Produto criado com sucesso!' });
      }
      
      await carregarProdutos(); // Recarregar lista
    } catch (error) {
      console.error('❌ Erro ao salvar produto:', error);
      toast({
        title: 'Erro ao salvar produto',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    }
  };

  const handleRemove = async (product: Produto) => {
    if (!confirm(`Deseja realmente remover ${product.name}?`)) return;
    
    console.log('🗑️ Removendo produto:', product.id);
    
    try {
      await produtosAPI.remover(product.id);
      toast({ title: 'Produto removido!' });
      await carregarProdutos();
    } catch (error) {
      console.error('❌ Erro ao remover produto:', error);
      toast({
        title: 'Erro ao remover produto',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <AppLayout title="Gestão de Estoque">
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground">Carregando produtos...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Gestão de Estoque">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Produtos em Estoque</CardTitle>
          <Button onClick={handleNew}>
            <Plus className="h-4 w-4 mr-2" />
            Novo Produto
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar produtos..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                className="pl-9" 
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredProdutos.length} produto(s) encontrado(s)
            </div>
          </div>

          {filteredProdutos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum produto encontrado</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Preço</TableHead>
                  <TableHead>Quantidade</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProdutos.map((produto) => {
                  const isLowStock = produto.stock <= produto.minStock;
                  const isOutOfStock = produto.stock === 0;

                  return (
                    <TableRow key={produto.id}>
                      <TableCell className="font-medium">{produto.name}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {produto.description || '-'}
                      </TableCell>
                      <TableCell>{formatCurrency(produto.price)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {produto.stock}
                          {isLowStock && <AlertTriangle className="h-4 w-4 text-destructive" />}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={isOutOfStock ? 'destructive' : isLowStock ? 'secondary' : 'default'}
                        >
                          {isOutOfStock ? 'Sem Estoque' : isLowStock ? 'Baixo' : 'Normal'}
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
                            <DropdownMenuItem onClick={() => handleEdit(produto)}>
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-destructive" 
                              onClick={() => handleRemove(produto)}
                            >
                              Remover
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
      <ProductFormModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        product={editingProduct} 
        onSave={handleSave} 
      />
    </AppLayout>
  );
}