import { Injectable } from '@nestjs/common';
import {
  SaleRepository,
  CreateSaleData,
} from '../../../../domain/repositories/sale.repository';
import { Sale, SaleItem } from '../../../../domain/entities/sale.entity';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class PrismaSaleRepository extends SaleRepository {
  private readonly prismaClient: PrismaService;

  constructor(prismaService?: PrismaService) {
    super();
    this.prismaClient = prismaService as any;
  }

  async create(sale: Sale): Promise<Sale> {
    const created = await this.prismaClient.sale.create({
      data: {
        id: sale.id,
        clientId: sale.clientId,
        total: sale.total,
        createdAt: sale.createdAt,
        updatedAt: sale.updatedAt,
        items: {
          create: sale.items.map((item) => ({
            id: item.id,
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            createdAt: item.createdAt,
            updatedAt: item.updatedAt,
          })),
        },
      },
      include: { items: true },
    });
    return new Sale({
      id: created.id,
      total: Number(created.total),
      clientId: created.clientId ?? undefined,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
      items: created.items.map(
        (item) =>
          new SaleItem({
            id: item.id,
            productId: item.productId,
            quantity: item.quantity,
            price: Number(item.price),
            saleId: item.saleId,
          }),
      ),
    });
  }

  async findById(id: string): Promise<Sale | null> {
    const sale = await this.prismaClient.sale.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!sale) return null;
    return new Sale({
      id: sale.id,
      total: Number(sale.total),
      clientId: sale.clientId ?? undefined,
      createdAt: sale.createdAt,
      updatedAt: sale.updatedAt,
      items: sale.items.map(
        (item) =>
          new SaleItem({
            id: item.id,
            productId: item.productId,
            quantity: item.quantity,
            price: Number(item.price),
            saleId: item.saleId,
          }),
      ),
    });
  }

  async findAll(): Promise<Sale[]> {
    const sales = await this.prismaClient.sale.findMany({
      include: { items: true },
    });
    return sales.map(
      (sale) =>
        new Sale({
          id: sale.id,
          total: Number(sale.total),
          clientId: sale.clientId ?? undefined,
          createdAt: sale.createdAt,
          updatedAt: sale.updatedAt,
          items: sale.items.map(
            (item) =>
              new SaleItem({
                id: item.id,
                productId: item.productId,
                quantity: item.quantity,
                price: Number(item.price),
                saleId: item.saleId,
              }),
          ),
        }),
    );
  }

  async createWithItems(data: CreateSaleData): Promise<Sale> {
    const created = await this.prismaClient.sale.create({
      data: {
        clientId: data.clientId,
        total: data.total,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: { items: true },
    });

    return new Sale({
      id: created.id,
      total: Number(created.total),
      clientId: created.clientId ?? undefined,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
      items: created.items.map(
        (item) =>
          new SaleItem({
            id: item.id,
            productId: item.productId,
            quantity: item.quantity,
            price: Number(item.price),
            saleId: item.saleId,
          }),
      ),
    });
  }
}
