import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  login(user: string, password: string) {
    if (!user?.trim() || !password) {
      throw new UnauthorizedException();
    }
    return {
      token: 'mock-jwt-token',
      user: { username: user.trim() },
    };
  }
}
