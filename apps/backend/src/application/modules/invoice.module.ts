import { Module } from '@nestjs/common';
import { InvoiceRepository } from 'src/domain/repositories/invoice.repository';
import { CreateInvoiceUseCase } from 'src/domain/use-cases/invoice/create-invoice.use-case';
import { ListInvoicesUseCase } from 'src/domain/use-cases/invoice/List-invoices.use-case';
import { InvoiceController } from 'src/infrastructure/controllers/invoice.controller';
import { PrismaInvoiceRepository } from 'src/infrastructure/database/prisma/repositories/prisma-invoice.repository';

@Module({
  providers: [
    CreateInvoiceUseCase,
    ListInvoicesUseCase,
    {
      provide: InvoiceRepository,
      useClass: PrismaInvoiceRepository,
    },
  ],
  controllers: [InvoiceController],
})
export class InvoiceModule {}
