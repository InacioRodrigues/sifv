import { Module } from '@nestjs/common';
import { CreateClientUseCase } from '../../domain/use-cases/client/create-client.use-case';
import { ListClientsUseCase } from '../../domain/use-cases/client/list-clients.use-case';
import { AuthModule } from '../../infrastructure/auth/auth.module';
import { ClientRepository } from '../../domain/repositories/client.repository';
import { PrismaClientRepository } from '../../infrastructure/database/prisma/repositories/prisma-client.repository';
import { ClientController } from 'src/infrastructure/controllers/client.controller';

@Module({
  imports: [AuthModule],
  providers: [
    CreateClientUseCase,
    ListClientsUseCase,
    {
      provide: ClientRepository,
      useClass: PrismaClientRepository,
    },
  ],
  controllers: [ClientController],
  exports: [CreateClientUseCase, ListClientsUseCase],
})
export class ClientModule {}
