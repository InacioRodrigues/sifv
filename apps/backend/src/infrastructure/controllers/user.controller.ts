import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateUserUseCase } from '../../domain/use-cases/user/create-user.use-case';
import { ListUsersUseCase } from '../../domain/use-cases/user/list-users.use-case';
import { Roles } from '../decorators/roles.decorator';
import { Role } from '../../domain/enums/role.enum';
import { AuthGuard } from 'src/infrastructure/guards/auth.guard';
import { CreateUserDto } from 'src/application/dtos/user/create-user.dto';
import { RolesGuard } from '../guards/roles.guard';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('users')
export class UserController {
  constructor(
    private createUserUseCase: CreateUserUseCase,
    private listUsersUseCase: ListUsersUseCase,
  ) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Criar novo usuário (Apenas ADMIN)' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.createUserUseCase.execute(createUserDto);
  }

  @Get()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Listar todos os usuários (Apenas ADMIN)' })
  findAll() {
    return this.listUsersUseCase.execute();
  }
}
