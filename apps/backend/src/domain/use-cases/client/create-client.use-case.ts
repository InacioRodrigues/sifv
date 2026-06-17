import { Injectable } from '@nestjs/common';
import { ClientRepository } from '../../repositories/client.repository';
import { Client } from '../../entities/client.entity';
import { CreateClientDto } from 'src/application/dtos/client/create-client.dto';

@Injectable()
export class CreateClientUseCase {
  constructor(private clientRepository: ClientRepository) {}

  async execute(dto: CreateClientDto): Promise<Client> {
    const client = new Client({
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      nif: dto.nif,
      address: dto.address,
    });

    return this.clientRepository.create(client);
  }
}
