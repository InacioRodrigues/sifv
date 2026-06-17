import { Invoice, InvoiceStatus } from '../entities/invoice.entity';

export interface CreateInvoiceData {
  saleId: string;
  invoiceNumber: string;
  status: InvoiceStatus;
}

export abstract class InvoiceRepository {
  abstract create(invoice: Invoice): Promise<Invoice>;
  abstract findBySaleId(saleId: string): Promise<Invoice | null>;
  abstract findByNumber(invoiceNumber: string): Promise<Invoice | null>;
  abstract findAll(): Promise<Invoice[]>;
}
