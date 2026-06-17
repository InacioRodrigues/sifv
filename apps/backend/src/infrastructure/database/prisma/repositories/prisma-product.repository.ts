import { Injectable } from '@nestjs/common';
import { ProductRepository } from '../../../../domain/repositories/product.repository';
import { Product } from '../../../../domain/entities/product.entity';
import { PrismaProductMapper } from '../mappers/prisma-product.mapper';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(private prisma: PrismaService) {}

  async create(product: Product): Promise<Product> {
    const data = PrismaProductMapper.toPrisma(product);
    const created = await this.prisma.product.create({ data });
    return PrismaProductMapper.toDomain(created);
  }

  async findById(id: string): Promise<Product | null> {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) return null;
    return PrismaProductMapper.toDomain(product);
  }

  async findAll(): Promise<Product[]> {
    const products = await this.prisma.product.findMany();
    return products.map(PrismaProductMapper.toDomain);
  }

  async update(id: string, product: Partial<Product>): Promise<Product> {
    const updated = await this.prisma.product.update({
      where: { id },
      data: product,
    });
    return PrismaProductMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.product.delete({ where: { id } });
  }
}
