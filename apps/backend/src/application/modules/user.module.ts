import { Module } from '@nestjs/common';
import { CreateUserUseCase } from '../../domain/use-cases/user/create-user.use-case';
import { ListUsersUseCase } from '../../domain/use-cases/user/list-users.use-case';
import { AuthModule } from '../../infrastructure/auth/auth.module';
import { UserController } from 'src/infrastructure/controllers/user.controller';

@Module({
  imports: [AuthModule],
  providers: [CreateUserUseCase, ListUsersUseCase],
  controllers: [UserController],
  exports: [CreateUserUseCase, ListUsersUseCase],
})
export class UserModule {}
