import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/database/prisma.service';
import { CreateSaleDto } from 'src/application/dtos/sales/create-sale.dto';
import { SaleItem } from 'src/domain/entities/sale.entity';
import { InvoiceStatus } from 'src/domain/enums/invoice.enum';

@Injectable()
export class CreateSaleUseCase {
  constructor(
    private prisma: PrismaService, // Necessário para transação se não houver Unit of Work
  ) {}

  async execute(dto: CreateSaleDto): Promise<any> {
    return this.prisma.$transaction(async (tx) => {
      let total = 0;
      const saleItems: SaleItem[] = [];

      for (const item of dto.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new NotFoundException(
            `Produto ${item.productId} não encontrado`,
          );
        }

        if (product.stock < item.quantity) {
          throw new BadRequestException(
            `Estoque insuficiente para o produto ${product.name}`,
          );
        }

        // Atualizar estoque
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });

        const price = Number(product.price);
        total += price * item.quantity;

        saleItems.push(
          new SaleItem({
            productId: item.productId,
            quantity: item.quantity,
            price: price,
          }),
        );
      }

      // Criar Venda
      const createdSale = await tx.sale.create({
        data: {
          clientId: dto.clientId,
          total: total,
          items: {
            create: saleItems.map((i) => ({
              productId: i.productId,
              quantity: i.quantity,
              price: i.price,
            })),
          },
        },
      });

      // Gerar Fatura
      const invoiceNumber = `FAT-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const createdInvoice = await tx.invoice.create({
        data: {
          saleId: createdSale.id,
          invoiceNumber: invoiceNumber,
          status: InvoiceStatus.EMITIDA,
        },
      });

      return {
        sale: createdSale,
        invoice: createdInvoice,
      };
    });
  }
}
