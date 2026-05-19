import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'ana', description: 'Username do utilizador' })
  @IsString()
  @IsNotEmpty()
  user: string;

  @ApiProperty({ example: 'secret123', description: 'Senha em texto plano' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
