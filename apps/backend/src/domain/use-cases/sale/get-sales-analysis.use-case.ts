import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/database/prisma.service';

@Injectable()
export class GetSalesAnalysisUseCase {
  constructor(private prisma: PrismaService) {}

  async execute() {
    const totalSales = await this.prisma.sale.count();
    const totalRevenue = await this.prisma.sale.aggregate({
      _sum: { total: true },
    });

    const topProducts = await this.prisma.saleItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5,
    });

    // Buscar nomes dos produtos para o dashboard
    const topProductsWithNames = await Promise.all(
      topProducts.map(async (item) => {
        const product = await this.prisma.product.findUnique({
          where: { id: item.productId },
          select: { name: true },
        });
        return {
          name: product?.name,
          quantity: item._sum.quantity,
        };
      }),
    );

    return {
      totalSales,
      totalRevenue: Number(totalRevenue._sum.total) || 0,
      topProducts: topProductsWithNames,
    };
  }
}
