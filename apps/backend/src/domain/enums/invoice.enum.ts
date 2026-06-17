export enum InvoiceStatus {
  EMITIDA = 'EMITIDA',
  CANCELADA = 'CANCELADA',
  PAGA = 'PAGA',
}

export interface CreateInvoiceData {
  saleId: string;
  invoiceNumber: string;
  status: InvoiceStatus;
}
