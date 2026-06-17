import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateClientDto {
  @ApiProperty({ example: 'admin@system.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'Administrador' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '123456789' })
  @IsString()
  @IsNotEmpty()
  nif: string;

  @ApiProperty({ example: 'Luanda, Angola' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ example: '+244 923 456 789' })
  @IsString()
  @IsNotEmpty()
  phone: string;
}
