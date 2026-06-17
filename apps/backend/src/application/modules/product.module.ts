import { Module } from '@nestjs/common';
import { CreateProductUseCase } from '../../domain/use-cases/product/create-product.use-case';
import { ListProductsUseCase } from '../../domain/use-cases/product/list-products.use-case';
import { ProductController } from 'src/infrastructure/controllers/product.controller';
import { AuthModule } from '../../infrastructure/auth/auth.module';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { PrismaProductRepository } from '../../infrastructure/database/prisma/repositories/prisma-product.repository';

@Module({
  imports: [AuthModule],
  providers: [
    CreateProductUseCase,
    ListProductsUseCase,
    {
      provide: ProductRepository,
      useClass: PrismaProductRepository,
    },
  ],
  controllers: [ProductController],
  exports: [CreateProductUseCase, ListProductsUseCase],
})
export class ProductModule {}
