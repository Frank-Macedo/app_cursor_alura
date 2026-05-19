import { User } from './user.entity';

export interface IUserRepository {
  findByUsername(username: string): Promise<User | undefined>;
  save(user: User): Promise<User>;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
