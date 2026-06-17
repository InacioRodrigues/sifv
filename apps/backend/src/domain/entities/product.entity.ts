export class Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  minStock: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(props: Partial<Product>) {
    Object.assign(this, props);
  }
}
