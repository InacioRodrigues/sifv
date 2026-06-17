import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/database/prisma.service';

@Injectable()
export class ListSalesUseCase {
  constructor(private prisma: PrismaService) {}

  async execute() {
    return this.prisma.sale.findMany({
      include: {
        items: {
          include: {
            product: true,
          },
        },
        invoice: true,
        client: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
