import { Module } from '@nestjs/common';
import { USER_REPOSITORY } from './constants';
import { UsersController } from './users.controller';
import { usersProviders } from './users.providers';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService, ...usersProviders],
  exports: [UsersService, USER_REPOSITORY],
})
export class UsersModule {}
