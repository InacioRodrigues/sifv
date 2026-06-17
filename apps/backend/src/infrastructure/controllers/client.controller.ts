import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateClientUseCase } from '../../domain/use-cases/client/create-client.use-case';
import { ListClientsUseCase } from '../../domain/use-cases/client/list-clients.use-case';
import { AuthGuard } from 'src/infrastructure/guards/auth.guard';
import { CreateClientDto } from 'src/application/dtos/client/create-client.dto';

@ApiTags('clients')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('clients')
export class ClientController {
  constructor(
    private createClientUseCase: CreateClientUseCase,
    private listClientsUseCase: ListClientsUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo cliente' })
  @ApiResponse({ status: 201, description: 'Cliente criado com sucesso' })
  create(@Body() createClientDto: CreateClientDto) {
    return this.createClientUseCase.execute(createClientDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os clientes' })
  findAll() {
    return this.listClientsUseCase.execute();
  }
}
