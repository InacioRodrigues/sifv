import { Injectable, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../../repositories/user.repository';
import { User } from '../../entities/user.entity';
import { CreateUserDto } from 'src/application/dtos/user/create-user.dto';

@Injectable()
export class CreateUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(dto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = new User({
      email: dto.email,
      password: hashedPassword,
      name: dto.name,
      role: dto.role,
      isActive: true,
    });

    return this.userRepository.create(user);
  }
}
