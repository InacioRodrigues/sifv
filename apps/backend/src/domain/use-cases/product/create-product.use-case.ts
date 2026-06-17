import { Injectable } from '@nestjs/common';
import { ProductRepository } from '../../repositories/product.repository';
import { Product } from '../../entities/product.entity';
import { CreateProductDto } from 'src/application/dtos/product/create-product.dto';

@Injectable()
export class CreateProductUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute(dto: CreateProductDto): Promise<Product> {
    const product = new Product({
      name: dto.name,
      description: dto.description,
      price: dto.price,
      stock: dto.stock,
      minStock: dto.minStock ?? 5,
    });

    return this.productRepository.create(product);
  }
}
