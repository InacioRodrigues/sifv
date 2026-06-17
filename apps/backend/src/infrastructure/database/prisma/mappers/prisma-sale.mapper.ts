import { Sale as PrismaSale, SaleItem as PrismaSaleItem } from '@prisma/client';
import { Sale, SaleItem } from '../../../../domain/entities/sale.entity';

export class PrismaSaleMapper {
  static toDomain(raw: PrismaSale & { items?: PrismaSaleItem[] }): Sale {
    return new Sale({
      id: raw.id,
      total: Number(raw.total),
      clientId: raw.clientId ?? undefined,
      items:
        raw.items?.map(
          (item) =>
            new SaleItem({
              id: item.id,
              saleId: item.saleId,
              productId: item.productId,
              quantity: item.quantity,
              price: Number(item.price),
            }),
        ) || [],
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPrisma(sale: Sale) {
    return {
      id: sale.id,
      clientId: sale.clientId,
      total: sale.total,
      createdAt: sale.createdAt,
      updatedAt: sale.updatedAt,
    };
  }
}
