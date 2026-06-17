export class Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  nif?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(props: Partial<Client>) {
    Object.assign(this, props);
  }
}
