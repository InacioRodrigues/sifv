import { Injectable, ConflictException } from '@nestjs/common';
import { InvoiceRepository } from '../../repositories/invoice.repository';
import { Invoice, InvoiceStatus } from '../../entities/invoice.entity';
import { randomUUID } from 'crypto';

interface CreateInvoiceInput {
  saleId: string;
}

@Injectable()
export class CreateInvoiceUseCase {
  constructor(private readonly invoiceRepository: InvoiceRepository) {}

  async execute({ saleId }: CreateInvoiceInput): Promise<Invoice> {
    const invoiceNumber = `INV-${Date.now()}`;

    const existing = await this.invoiceRepository.findByNumber(invoiceNumber);
    if (existing) {
      throw new ConflictException('Número de fatura já existe');
    }

    const invoice = new Invoice({
      id: randomUUID(),
      saleId,
      invoiceNumber,
      status: InvoiceStatus.EMITIDA,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return this.invoiceRepository.create(invoice);
  }
}
