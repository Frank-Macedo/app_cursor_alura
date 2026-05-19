import { Module } from '@nestjs/common';
import { UserRepositoryFactory } from './user-repository.factory';
import { USER_REPOSITORY } from './user.repository';

@Module({
  providers: [UserRepositoryFactory],
  exports: [USER_REPOSITORY],
})
export class UsersModule {}
