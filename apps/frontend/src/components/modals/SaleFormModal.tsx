import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import { produtosAPI } from '@/services/api';
import type { Produto } from '@/types';
import { toast } from '@/hooks/use-toast';

interface SaleFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: { clientId?: string; items: { productId: string; quantity: number }[] }) => void;
}

export function SaleFormModal({ open, onOpenChange, onSave }: SaleFormModalProps) {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [clientId, setClientId] = useState('');
  const [items, setItems] = useState<{ productId: string; quantity: number }[]>([
    { productId: '', quantity: 1 },
  ]);

  useEffect(() => {
    if (open) {
      carregarProdutos();
    }
  }, [open]);

  const carregarProdutos = async () => {
    try {
      const data = await produtosAPI.listar();
      setProdutos(data.filter(p => p.stock > 0)); // Apenas produtos com estoque
    } catch (error) {
      toast({
        title: 'Erro ao carregar produtos',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
        variant: 'destructive',
      });
    }
  };

  const addItem = () => {
    setItems([...items, { productId: '', quantity: 1 }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: 'productId' | 'quantity', value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar
    if (items.some(item => !item.productId || item.quantity <= 0)) {
      toast({
        title: 'Erro',
        description: 'Preencha todos os produtos e quantidades',
        variant: 'destructive',
      });
      return;
    }

    onSave({
      clientId: clientId || undefined,
      items: items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    });
    
    // Reset
    setClientId('');
    setItems([{ productId: '', quantity: 1 }]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Nova Venda</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="clientId">Cliente (opcional)</Label>
            <Input
              id="clientId"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              placeholder="ID do cliente"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Produtos</Label>
              <Button type="button" variant="outline" size="sm" onClick={addItem}>
                <Plus className="h-4 w-4 mr-1" />
                Adicionar Item
              </Button>
            </div>

            {items.map((item, index) => (
              <div key={index} className="flex items-end gap-2">
                <div className="flex-1">
                  <Label className="text-xs">Produto</Label>
                  <Select
                    value={item.productId}
                    onValueChange={(value) => updateItem(index, 'productId', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um produto" />
                    </SelectTrigger>
                    <SelectContent>
                      {produtos.map((produto) => (
                        <SelectItem key={produto.id} value={produto.id}>
                          {produto.name} (Estoque: {produto.stock})
</SelectItem>
))}
</SelectContent>
</Select>
</div> <div className="w-24">
              <Label className="text-xs">Qtd.</Label>
              <Input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
              />
            </div>

            {items.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeItem(index)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
        ))}
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
          Cancelar
        </Button>
        <Button type="submit">Criar Venda</Button>
      </DialogFooter>
    </form>
  </DialogContent>
</Dialog>
);
}
