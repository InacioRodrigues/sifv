import { Injectable } from '@nestjs/common';
import { ClientRepository } from '../../repositories/client.repository';
import { Client } from '../../entities/client.entity';

@Injectable()
export class ListClientsUseCase {
  constructor(private clientRepository: ClientRepository) {}

  async execute(): Promise<Client[]> {
    return this.clientRepository.findAll();
  }
}
