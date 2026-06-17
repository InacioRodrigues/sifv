import { Brain, TrendingUp, Package, Users, Sparkles, AlertTriangle } from 'lucide-react';
import { AppLayout } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockInsights, mockSugestoesReposicao } from '@/data/mockData';

const tipoConfig = {
  venda: { icon: TrendingUp, color: 'text-blue-500' },
  estoque: { icon: Package, color: 'text-orange-500' },
  cliente: { icon: Users, color: 'text-green-500' },
  promocao: { icon: Sparkles, color: 'text-purple-500' },
};

const impactoColors = { alto: 'destructive', medio: 'secondary', baixo: 'outline' } as const;
const urgenciaColors = { critica: 'destructive', alta: 'destructive', media: 'secondary', baixa: 'outline' } as const;

export default function Insights() {
  return (
    <AppLayout title="Insights IA">
      <div className="space-y-6">
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Inteligência Artificial</h2>
              <p className="text-muted-foreground">Insights automáticos baseados nos dados do seu negócio</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>Insights Detectados</CardTitle><CardDescription>Padrões e oportunidades identificados</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {mockInsights.map((insight) => {
                const config = tipoConfig[insight.tipo];
                return (
                  <div key={insight.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <config.icon className={`h-5 w-5 ${config.color}`} />
                        <span className="font-medium">{insight.titulo}</span>
                      </div>
                      <Badge variant={impactoColors[insight.impacto]}>Impacto {insight.impacto}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{insight.descricao}</p>
                    {insight.acao && <Button size="sm" variant="outline">{insight.acao}</Button>}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Sugestões de Reposição</CardTitle><CardDescription>Produtos que precisam de atenção</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {mockSugestoesReposicao.map((sugestao) => (
                <div key={sugestao.produtoId} className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={sugestao.urgencia === 'critica' ? 'h-5 w-5 text-destructive' : 'h-5 w-5 text-orange-500'} />
                      <span className="font-medium">{sugestao.nome}</span>
                    </div>
                    <Badge variant={urgenciaColors[sugestao.urgencia]}>{sugestao.urgencia}</Badge>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span className="text-muted-foreground">Atual: <span className="text-foreground font-medium">{sugestao.quantidadeAtual}</span></span>
                    <span className="text-muted-foreground">Sugerido: <span className="text-foreground font-medium">{sugestao.quantidadeSugerida}</span></span>
                  </div>
                  <p className="text-sm text-muted-foreground">{sugestao.motivo}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
