import {
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import type { IUserRepository } from '../users/user.repository';
import { USER_REPOSITORY } from '../users/user.repository';

@Injectable()
export class AuthService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async login(user: string, password: string) {
    const username = user?.trim();
    if (!username || !password) {
      throw new UnauthorizedException();
    }

    const storedUser = await this.userRepository.findByUsername(username);
    if (!storedUser) {
      throw new UnauthorizedException();
    }

    const passwordMatches = await bcrypt.compare(
      password,
      storedUser.passwordHash,
    );
    if (!passwordMatches) {
      throw new UnauthorizedException();
    }

    return this.buildAuthResponse(username);
  }

  async register(name: string, user: string, password: string) {
    const trimmedName = name?.trim();
    const username = user?.trim();
    if (!trimmedName || !username || !password) {
      throw new UnauthorizedException();
    }

    const existingUser = await this.userRepository.findByUsername(username);
    if (existingUser) {
      throw new ConflictException();
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await this.userRepository.save({
      id: randomUUID(),
      name: trimmedName,
      username,
      passwordHash,
    });

    return this.buildAuthResponse(username);
  }

  private buildAuthResponse(username: string) {
    const token = this.jwtService.sign({ sub: username, username });
    return {
      token,
      user: { username },
    };
  }
}
