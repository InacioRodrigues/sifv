import { Injectable } from '@nestjs/common';
import { InvoiceRepository } from '../../../../domain/repositories/invoice.repository';
import {
  Invoice,
  InvoiceStatus as DomainInvoiceStatus, // Renomeado para evitar conflito
} from '../../../../domain/entities/invoice.entity';
import { PrismaService } from '../../prisma.service';
import { InvoiceStatus as PrismaInvoiceStatus } from '@prisma/client';

@Injectable()
export class PrismaInvoiceRepository extends InvoiceRepository {
  private prismaClient: PrismaService;

  constructor(prismaService: PrismaService) {
    super();
    this.prismaClient = prismaService;
  }

  async create(invoice: Invoice): Promise<Invoice> {
    const created = await this.prismaClient.invoice.create({
      data: {
        id: invoice.id,
        saleId: invoice.saleId,
        invoiceNumber: invoice.invoiceNumber,
        status: invoice.status as unknown as PrismaInvoiceStatus,
        createdAt: invoice.createdAt,
        updatedAt: invoice.updatedAt,
      } as any,
    });

    return new Invoice({
      id: created.id,
      saleId: created.saleId,
      invoiceNumber: created.invoiceNumber,
      status: created.status as unknown as DomainInvoiceStatus,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    });
  }

  async findBySaleId(saleId: string): Promise<Invoice | null> {
    const invoice = await this.prismaClient.invoice.findFirst({
      where: { saleId },
    });

    if (!invoice) return null;

    return new Invoice({
      id: invoice.id,
      saleId: invoice.saleId,
      invoiceNumber: invoice.invoiceNumber,
      status: invoice.status as unknown as DomainInvoiceStatus,
      createdAt: invoice.createdAt,
      updatedAt: invoice.updatedAt,
    });
  }

  async findByNumber(invoiceNumber: string): Promise<Invoice | null> {
    const invoice = await this.prismaClient.invoice.findUnique({
      where: { invoiceNumber },
    });

    if (!invoice) return null;

    return new Invoice({
      id: invoice.id,
      saleId: invoice.saleId,
      invoiceNumber: invoice.invoiceNumber,
      status: invoice.status as unknown as DomainInvoiceStatus,
      createdAt: invoice.createdAt,
      updatedAt: invoice.updatedAt,
    });
  }

  async findAll(): Promise<Invoice[]> {
    const invoices = await this.prismaClient.invoice.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return invoices.map(
      (invoice) =>
        new Invoice({
          id: invoice.id,
          saleId: invoice.saleId,
          invoiceNumber: invoice.invoiceNumber,
          status: invoice.status as any,
          createdAt: invoice.createdAt,
          updatedAt: invoice.updatedAt,
        }),
    );
  }
}
