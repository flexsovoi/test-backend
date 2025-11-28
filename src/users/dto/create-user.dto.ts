import { IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  UserEmailField,
  UserFirstNameField,
  UserLastNameField,
  UserPasswordField,
} from '../decorators';
import { UserRole } from '../types/user.types';

export class CreateUserDto {
  @ApiProperty({
    description:
      'Email адрес пользователя. Должен быть валидным email адресом и уникальным в системе. Автоматически преобразуется в нижний регистр',
    example: 'ivan.petrov@example.com',
    type: String,
    format: 'email',
    maxLength: 255,
  })
  @UserEmailField()
  email: string;

  @ApiProperty({
    description:
      'Пароль пользователя. Должен содержать минимум 8 символов, включая заглавные и строчные буквы, а также цифры',
    example: 'SecurePass123',
    type: String,
    minLength: 8,
    maxLength: 128,
    format: 'password',
  })
  @UserPasswordField()
  password: string;

  @ApiProperty({
    description:
      'Имя пользователя. Должно содержать только буквы, пробелы, дефисы и апострофы. Минимум 2 символа, максимум 50. Автоматически преобразуется с заглавной буквы',
    example: 'Иван',
    type: String,
    minLength: 2,
    maxLength: 50,
  })
  @UserFirstNameField()
  firstName: string;

  @ApiProperty({
    description:
      'Фамилия пользователя. Должна содержать только буквы, пробелы, дефисы и апострофы. Минимум 2 символа, максимум 50. Автоматически преобразуется с заглавной буквы',
    example: 'Петров',
    type: String,
    minLength: 2,
    maxLength: 50,
  })
  @UserLastNameField()
  lastName: string;

  @ApiPropertyOptional({
    description:
      'Роль пользователя в системе. По умолчанию устанавливается "user"',
    enum: UserRole,
    example: UserRole.USER,
    enumName: 'UserRole',
    default: UserRole.USER,
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
