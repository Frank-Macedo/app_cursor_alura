import { InMemoryUserRepository } from './in-memory-user.repository';
import { IUserRepository, USER_REPOSITORY } from './user.repository';

export const UserRepositoryFactory = {
  provide: USER_REPOSITORY,
  useFactory: (): IUserRepository => new InMemoryUserRepository(),
};
