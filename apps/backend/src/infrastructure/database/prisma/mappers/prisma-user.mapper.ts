import { User as PrismaUser, Role as PrismaRole } from '@prisma/client';
import { User } from '../../../../domain/entities/user.entity';
import { Role } from '../../../../domain/enums/role.enum';

export class PrismaUserMapper {
  static toDomain(raw: PrismaUser): User {
    return new User({
      id: raw.id,
      email: raw.email,
      password: raw.password,
      name: raw.name,
      role: this.mapRoleToDomain(raw.role),
      isActive: raw.isActive,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPrisma(user: User) {
    return {
      id: user.id,
      email: user.email,
      password: user.password,
      name: user.name,
      role: this.mapRoleToPrisma(user.role),
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  private static mapRoleToDomain(prismaRole: PrismaRole): Role {
    const roleMap: Record<PrismaRole, Role> = {
      [PrismaRole.ADMIN]: Role.ADMIN,
      [PrismaRole.VENDEDOR]: Role.VENDEDOR,
    };
    return roleMap[prismaRole];
  }

  private static mapRoleToPrisma(domainRole: Role): PrismaRole {
    const roleMap: Record<Role, PrismaRole> = {
      [Role.ADMIN]: PrismaRole.ADMIN,
      [Role.VENDEDOR]: PrismaRole.VENDEDOR,
    };
    return roleMap[domainRole];
  }
}
