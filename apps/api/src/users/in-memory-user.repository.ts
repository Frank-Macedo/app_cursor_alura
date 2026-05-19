import { User } from './user.entity';
import { IUserRepository } from './user.repository';

export class InMemoryUserRepository implements IUserRepository {
  private readonly store = new Map<string, User>();

  findByUsername(username: string): Promise<User | undefined> {
    return Promise.resolve(this.store.get(username));
  }

  save(user: User): Promise<User> {
    this.store.set(user.username, user);
    return Promise.resolve(user);
  }
}
