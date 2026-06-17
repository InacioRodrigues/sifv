import { Injectable } from '@nestjs/common';
import { ClientRepository } from '../../../../domain/repositories/client.repository';
import { Client } from '../../../../domain/entities/client.entity';
import { PrismaService } from '../../prisma.service';
import { PrismaClientMapper } from '../mappers/prisma-client.mapper';

@Injectable()
export class PrismaClientRepository implements ClientRepository {
  constructor(private prisma: PrismaService) {}

  async create(client: Client): Promise<Client> {
    const data = PrismaClientMapper.toPrisma(client);
    const created = await this.prisma.client.create({ data });
    return PrismaClientMapper.toDomain(created);
  }

  async findById(id: string): Promise<Client | null> {
    const client = await this.prisma.client.findUnique({ where: { id } });
    if (!client) return null;
    return PrismaClientMapper.toDomain(client);
  }

  async findAll(): Promise<Client[]> {
    const clients = await this.prisma.client.findMany();
    return clients.map(PrismaClientMapper.toDomain);
  }

  async update(id: string, client: Partial<Client>): Promise<Client> {
    const updated = await this.prisma.client.update({
      where: { id },
      data: client,
    });
    return PrismaClientMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.client.delete({ where: { id } });
  }
}
