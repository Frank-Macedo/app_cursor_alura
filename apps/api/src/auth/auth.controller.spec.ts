import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { InMemoryUserRepository } from '../users/in-memory-user.repository';
import { USER_REPOSITORY } from '../users/user.repository';

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        AuthService,
        {
          provide: USER_REPOSITORY,
          useValue: new InMemoryUserRepository(),
        },
        {
          provide: JwtService,
          useValue: {
            sign: () => 'test-jwt-token',
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('returns a token and user when credentials are valid', async () => {
    await controller.register({ name: 'Ana', user: 'ana', password: 'secret' });
    const out = await controller.login({ user: 'ana', password: 'secret' });
    expect(out.token).toBeDefined();
    expect(out.user.username).toBe('ana');
  });

  it('throws UnauthorizedException when password is wrong', async () => {
    await controller.register({ name: 'Ana', user: 'ana', password: 'secret' });
    await expect(
      controller.login({ user: 'ana', password: 'wrong' }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('returns a token and user on register', async () => {
    const out = await controller.register({
      name: 'Bob',
      user: 'bob',
      password: 'pass',
    });
    expect(out.token).toBeDefined();
    expect(out.user.username).toBe('bob');
  });

  it('throws ConflictException on duplicate username', async () => {
    await controller.register({ name: 'Bob', user: 'bob', password: 'pass' });
    await expect(
      controller.register({ name: 'Bob2', user: 'bob', password: 'pass2' }),
    ).rejects.toThrow(ConflictException);
  });
});
