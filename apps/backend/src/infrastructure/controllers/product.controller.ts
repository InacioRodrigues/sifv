import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateProductUseCase } from '../../domain/use-cases/product/create-product.use-case';
import { ListProductsUseCase } from '../../domain/use-cases/product/list-products.use-case';
import { CreateProductDto } from '../../application/dtos/product/create-product.dto';
import { Roles } from '../decorators/roles.decorator';
import { Role } from '../../domain/enums/role.enum';
import { AuthGuard } from 'src/infrastructure/guards/auth.guard';
import { RolesGuard } from '../guards/roles.guard';

@ApiTags('products')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('products')
export class ProductController {
  constructor(
    private createProductUseCase: CreateProductUseCase,
    private listProductsUseCase: ListProductsUseCase,
  ) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Criar novo produto (Apenas ADMIN)' })
  @ApiResponse({ status: 201, description: 'Produto criado com sucesso' })
  create(@Body() createProductDto: CreateProductDto) {
    return this.createProductUseCase.execute(createProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os produtos' })
  findAll() {
    return this.listProductsUseCase.execute();
  }
}
