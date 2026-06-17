import { Client as PrismaClient } from '@prisma/client';
import { Client } from '../../../../domain/entities/client.entity';

export class PrismaClientMapper {
  static toDomain(raw: PrismaClient): Client {
    return new Client({
      id: raw.id,
      name: raw.name,
      email: raw.email ?? undefined,
      phone: raw.phone ?? undefined,
      nif: raw.nif ?? undefined,
      address: raw.address ?? undefined,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPrisma(client: Client) {
    return {
      id: client.id,
      name: client.name,
      email: client.email,
      phone: client.phone,
      nif: client.nif,
      address: client.address,
      createdAt: client.createdAt,
      updatedAt: client.updatedAt,
    };
  }
}
