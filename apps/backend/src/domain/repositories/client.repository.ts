import { Client } from '../entities/client.entity';

export abstract class ClientRepository {
  abstract create(client: Client): Promise<Client>;
  abstract findById(id: string): Promise<Client | null>;
  abstract findAll(): Promise<Client[]>;
  abstract update(id: string, client: Partial<Client>): Promise<Client>;
  abstract delete(id: string): Promise<void>;
}
