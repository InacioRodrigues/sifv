import { Product as PrismaProduct } from '@prisma/client';
import { Product } from '../../../../domain/entities/product.entity';

export class PrismaProductMapper {
  static toDomain(raw: PrismaProduct): Product {
    return new Product({
      id: raw.id,
      name: raw.name,
      description: raw.description ?? undefined,
      price: Number(raw.price),
      stock: raw.stock,
      minStock: raw.minStock,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPrisma(product: Product) {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      minStock: product.minStock,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }
}
