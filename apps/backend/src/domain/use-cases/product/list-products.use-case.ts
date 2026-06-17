import { Injectable } from '@nestjs/common';
import { ProductRepository } from '../../repositories/product.repository';
import { Product } from '../../entities/product.entity';

@Injectable()
export class ListProductsUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}
