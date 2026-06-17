// src/infrastructure/database/prisma/mappers/invoice-status.mapper.ts
import { InvoiceStatus as DomainInvoiceStatus } from '../../../../domain/entities/invoice.entity';
import { InvoiceStatus as PrismaInvoiceStatus } from '@prisma/client';

export function toPrismaInvoiceStatus(
  status: DomainInvoiceStatus,
): PrismaInvoiceStatus {
  const mapping: Record<DomainInvoiceStatus, PrismaInvoiceStatus> = {
    [DomainInvoiceStatus.EMITIDA]: PrismaInvoiceStatus.EMITIDA,
    [DomainInvoiceStatus.CANCELADA]: PrismaInvoiceStatus.CANCELADA,
    [DomainInvoiceStatus.PAGA]: PrismaInvoiceStatus.PAGA,
  };
  return mapping[status];
}

export function toDomainInvoiceStatus(
  status: PrismaInvoiceStatus,
): DomainInvoiceStatus {
  const mapping: Record<PrismaInvoiceStatus, DomainInvoiceStatus> = {
    [PrismaInvoiceStatus.EMITIDA]: DomainInvoiceStatus.EMITIDA,
    [PrismaInvoiceStatus.CANCELADA]: DomainInvoiceStatus.CANCELADA,
    [PrismaInvoiceStatus.PAGA]: DomainInvoiceStatus.PAGA,
  };
  return mapping[status];
}
