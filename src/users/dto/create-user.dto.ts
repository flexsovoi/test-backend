import { IsEnum, IsOptional } from 'class-validator';
import {
  UserEmailField,
  UserFirstNameField,
  UserLastNameField,
  UserPasswordField,
} from '../decorators';
import { UserRole } from '../types/user.types';

export class CreateUserDto {
  @UserEmailField()
  email: string;

  @UserPasswordField()
  password: string;

  @UserFirstNameField()
  firstName: string;

  @UserLastNameField()
  lastName: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
