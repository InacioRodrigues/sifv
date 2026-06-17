import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../guards/auth.guard';
import { PrismaService } from 'src/infrastructure/database/prisma.service';

@ApiTags('invoices')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('invoices')
export class InvoiceController {
  constructor(private prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as faturas' })
  async findAll() {
    return this.prisma.invoice.findMany({
      include: {
        sale: {
          include: {
            client: true,
            items: {
              include: {
                product: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
