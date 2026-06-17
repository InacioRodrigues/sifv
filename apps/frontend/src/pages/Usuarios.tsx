import { useState, useEffect } from 'react';
import { Search, Plus, MoreHorizontal, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { UserFormModal } from '@/components/modals';
import { User } from '@/types';
import { toast } from '@/hooks/use-toast';
import { usuariosAPI } from '@/services/api';

export default function Usuarios() {
  console.log('🎯 Componente Usuarios renderizado');
  
  const [search, setSearch] = useState('');
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Carregar usuários ao montar o componente
  useEffect(() => {
    carregarUsuarios();
  }, []);

  const carregarUsuarios = async () => {
    console.log('📡 Carregando usuários da API...');
    
    try {
      setIsLoading(true);
      const data = await usuariosAPI.listar();
      console.log('✅ Usuários carregados:', data);
      setUsuarios(data);
    } catch (error) {
      console.error('❌ Erro ao carregar usuários:', error);
      toast({
        title: 'Erro ao carregar usuários',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredUsuarios = usuarios.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleNew = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleSave = async (data: Partial<User> & { password?: string }) => {
    console.log('💾 Salvando usuário:', data);
    
    try {
      if (data.id) {
        // Atualizar usuário existente
        await usuariosAPI.atualizar(data.id, data);
        toast({ title: 'Usuário atualizado com sucesso!' });
      } else {
        // Criar novo usuário
        if (!data.password) {
          toast({
            title: 'Erro',
            description: 'Senha é obrigatória para novos usuários',
            variant: 'destructive',
          });
          return;
        }
        
        await usuariosAPI.criar({
          name: data.name!,
          email: data.email!,
          password: data.password,
          role: data.role!,
        });
        toast({ title: 'Usuário criado com sucesso!' });
      }
      
      await carregarUsuarios(); // Recarregar lista
    } catch (error) {
      console.error('❌ Erro ao salvar usuário:', error);
      toast({
        title: 'Erro ao salvar usuário',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    }
  };

  const handleToggleActive = async (user: User) => {
    console.log('🔄 Alternando status do usuário:', user.id);
    
    try {
      await usuariosAPI.alternarStatus(user.id);
      toast({ title: `Usuário ${user.isActive ? 'desativado' : 'ativado'}!` });
      await carregarUsuarios();
    } catch (error) {
      console.error('❌ Erro ao alterar status:', error);
      toast({
        title: 'Erro ao alterar status',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    }
  };

  const handleRemove = async (user: User) => {
    if (!confirm(`Deseja realmente remover ${user.name}?`)) return;
    
    console.log('🗑️ Removendo usuário:', user.id);
    
    try {
      await usuariosAPI.remover(user.id);
      toast({ title: 'Usuário removido!' });
      await carregarUsuarios();
    } catch (error) {
      console.error('❌ Erro ao remover usuário:', error);
      toast({
        title: 'Erro ao remover usuário',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <AppLayout title="Gestão de Usuários">
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground">Carregando usuários...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Gestão de Usuários">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Usuários</CardTitle>
          <Button onClick={handleNew}>
            <Plus className="h-4 w-4 mr-2" />
            Novo Usuário
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar usuários..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                className="pl-9" 
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredUsuarios.length} usuário(s) encontrado(s)
            </div>
          </div>

          {filteredUsuarios.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum usuário encontrado</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Perfil</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Criado em</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsuarios.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.isActive ? 'default' : 'destructive'}>
                        {user.isActive ? 'Ativo' : 'Inativo'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(user)}>
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleToggleActive(user)}>
                            {user.isActive ? 'Desativar' : 'Ativar'}
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive" 
                            onClick={() => handleRemove(user)}
                          >
                            Remover
                          </DropdownMenuItem>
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
      <UserFormModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        user={editingUser} 
        onSave={handleSave} 
      />
    </AppLayout>
  );
}