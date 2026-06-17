import { Invoice as PrismaInvoice } from '@prisma/client';
import {
  Invoice,
  InvoiceStatus,
} from '../../../../domain/entities/invoice.entity';

export class PrismaInvoiceMapper {
  static toDomain(raw: PrismaInvoice): Invoice {
    return new Invoice({
      id: raw.id,
      invoiceNumber: raw.invoiceNumber,
      saleId: raw.saleId,
      status: raw.status as InvoiceStatus,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPrisma(invoice: Invoice) {
    return {
      id: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      saleId: invoice.saleId,
      status: invoice.status,
      createdAt: invoice.createdAt,
      updatedAt: invoice.updatedAt,
    };
  }
}
