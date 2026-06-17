import { Role } from '../enums/role.enum';

export class User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: Role;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(props: Partial<User>) {
    Object.assign(this, props);
  }
}
