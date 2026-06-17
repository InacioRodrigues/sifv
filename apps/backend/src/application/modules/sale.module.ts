import { Module } from '@nestjs/common';
import { CreateSaleUseCase } from '../../domain/use-cases/sale/create-sale.use-case';
import { AuthModule } from '../../infrastructure/auth/auth.module';
import { ProductModule } from './product.module';
import { SaleRepository } from '../../domain/repositories/sale.repository';
import { PrismaSaleRepository } from '../../infrastructure/database/prisma/repositories/prisma-sale.repository';
import { InvoiceRepository } from '../../domain/repositories/invoice.repository';
import { PrismaInvoiceRepository } from '../../infrastructure/database/prisma/repositories/prisma-invoice.repository';
import { SaleController } from 'src/infrastructure/controllers/sale.controller';
import { ListSalesUseCase } from 'src/domain/use-cases/sale/list-sales.use-case';
import { GetSalesAnalysisUseCase } from 'src/domain/use-cases/sale/get-sales-analysis.use-case';

@Module({
  imports: [AuthModule, ProductModule],
  providers: [
    CreateSaleUseCase,
    ListSalesUseCase,
    GetSalesAnalysisUseCase,
    {
      provide: SaleRepository,
      useClass: PrismaSaleRepository,
    },
    {
      provide: InvoiceRepository,
      useClass: PrismaInvoiceRepository,
    },
  ],
  controllers: [SaleController],
  exports: [CreateSaleUseCase],
})
export class SaleModule {}
