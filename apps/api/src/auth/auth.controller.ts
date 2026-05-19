import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiConflictResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { AuthResponseDto } from './dto/auth-response.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Autentica um utilizador e devolve um JWT' })
  @ApiOkResponse({
    description: 'Login efetuado com sucesso',
    type: AuthResponseDto,
  })
  @ApiUnauthorizedResponse({ description: 'Credenciais inválidas' })
  login(@Body() body: LoginDto) {
    return this.authService.login(body.user, body.password);
  }

  @Post('register')
  @ApiOperation({ summary: 'Cria um novo utilizador e devolve um JWT' })
  @ApiCreatedResponse({
    description: 'Utilizador criado com sucesso',
    type: AuthResponseDto,
  })
  @ApiConflictResponse({ description: 'Username já existe' })
  @ApiUnauthorizedResponse({ description: 'Payload inválido' })
  register(@Body() body: RegisterDto) {
    return this.authService.register(body.name, body.user, body.password);
  }
}
