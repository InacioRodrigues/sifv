import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { LoginUseCase } from '../../domain/use-cases/auth/login.use-case';
import { AuthController } from '../controllers/auth.controller';
import { UserRepository } from '../../domain/repositories/user.repository';
import { PrismaUserRepository } from '../database/prisma/repositories/prisma-user.repository';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      global: true,
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
       signOptions: {
       expiresIn: (configService.get<string>('JWT_EXPIRES_IN') || '1d') as any,
},
      }),
    }),
  ],
  providers: [
    LoginUseCase,
    {
      provide: UserRepository,
      useClass: PrismaUserRepository,
    },
  ],
  controllers: [AuthController],
  exports: [JwtModule, LoginUseCase, UserRepository],
})
export class AuthModule {}