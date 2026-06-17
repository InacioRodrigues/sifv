export class SaleItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  saleId: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(props: Partial<SaleItem>) {
    Object.assign(this, props);
  }
}

export class Sale {
  id: string;
  clientId?: string;
  total: number;
  items: SaleItem[];
  createdAt: Date;
  updatedAt: Date;

  constructor(props: Partial<Sale>) {
    Object.assign(this, props);
    this.items = props.items || [];
  }
}
