export enum InvoiceStatus {
  EMITIDA = 'EMITIDA',
  CANCELADA = 'CANCELADA',
  PAGA = 'PAGA',
}

export class Invoice {
  id: string;
  saleId: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  createdAt: Date;
  updatedAt: Date;

  constructor(props: Partial<Invoice>) {
    Object.assign(this, props);
  }
}
