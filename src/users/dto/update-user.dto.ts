import { PartialType } from '@nestjs/mapped-types';
import { IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiPropertyOptional({
    description:
      'Обновленный email адрес пользователя. Должен быть валидным и уникальным',
    example: 'new.email@example.com',
    type: String,
    format: 'email',
    maxLength: 255,
  })
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    description: 'Обновленное имя пользователя',
    example: 'Петр',
    type: String,
    minLength: 2,
    maxLength: 50,
  })
  @IsOptional()
  firstName?: string;

  @ApiPropertyOptional({
    description: 'Обновленная фамилия пользователя',
    example: 'Иванов',
    type: String,
    minLength: 2,
    maxLength: 50,
  })
  @IsOptional()
  lastName?: string;

  @ApiPropertyOptional({
    description:
      'Новый пароль пользователя. Должен соответствовать требованиям безопасности (минимум 8 символов, заглавные и строчные буквы, цифры)',
    example: 'NewSecurePass456',
    type: String,
    minLength: 8,
    maxLength: 128,
    format: 'password',
  })
  @IsOptional()
  password?: string;
}
