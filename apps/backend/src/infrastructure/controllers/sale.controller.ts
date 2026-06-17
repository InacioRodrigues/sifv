import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateSaleUseCase } from '../../domain/use-cases/sale/create-sale.use-case';
import { AuthGuard } from '../guards/auth.guard';
import { CreateSaleDto } from 'src/application/dtos/sales/create-sale.dto';
import { ListSalesUseCase } from 'src/domain/use-cases/sale/list-sales.use-case';
import { GetSalesAnalysisUseCase } from 'src/domain/use-cases/sale/get-sales-analysis.use-case';

@ApiTags('sales')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('sales')
export class SaleController {
  constructor(
    private createSaleUseCase: CreateSaleUseCase,
    private listSalesUseCase: ListSalesUseCase,
    private getSalesAnalysisUseCase: GetSalesAnalysisUseCase,
  ) {}
  @Post()
  @ApiOperation({ summary: 'Registrar nova venda e gerar fatura' })
  @ApiResponse({ status: 201, description: 'Venda realizada com sucesso' })
  create(@Body() createSaleDto: CreateSaleDto) {
    return this.createSaleUseCase.execute(createSaleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as vendas' })
  findAll() {
    return this.listSalesUseCase.execute();
  }

  @Get('analysis')
  @ApiOperation({ summary: 'Análise de vendas para dashboard' })
  getAnalysis() {
    return this.getSalesAnalysisUseCase.execute();
  }
}
