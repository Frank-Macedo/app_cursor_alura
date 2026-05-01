import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [AuthService],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('returns token and user on success', () => {
    const out = controller.login({ user: 'ana', password: 'secret' });
    expect(out).toEqual({
      token: 'mock-jwt-token',
      user: { username: 'ana' },
    });
  });

  it('throws Unauthorized when missing credentials', () => {
    expect(() => controller.login({ user: '', password: '' })).toThrow(
      UnauthorizedException,
    );
  });
});
