import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Ana Silva', description: 'Nome completo' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'ana', description: 'Username único do utilizador' })
  @IsString()
  @IsNotEmpty()
  user: string;

  @ApiProperty({ example: 'secret123', description: 'Senha em texto plano' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
