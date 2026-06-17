import { Sale } from '../entities/sale.entity';

export interface CreateSaleData {
  clientId: string;
  total: number;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
}

export abstract class SaleRepository {
  abstract create(sale: Sale): Promise<Sale>;
  abstract findById(id: string): Promise<Sale | null>;
  abstract findAll(): Promise<Sale[]>;
  abstract createWithItems(data: CreateSaleData): Promise<Sale>;
}
