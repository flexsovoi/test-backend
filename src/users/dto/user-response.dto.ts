import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from '../types/user.types';

export class UserResponseDto {
  @ApiProperty({
    description: 'Уникальный идентификатор пользователя',
    example: 1,
    type: Number,
  })
  id: number;

  @ApiProperty({
    description: 'Email адрес пользователя',
    example: 'ivan.petrov@example.com',
    type: String,
  })
  email: string;

  @ApiProperty({
    description: 'Имя пользователя',
    example: 'Иван',
    type: String,
  })
  firstName: string;

  @ApiProperty({
    description: 'Фамилия пользователя',
    example: 'Петров',
    type: String,
  })
  lastName: string;

  @ApiProperty({
    description: 'Роль пользователя в системе',
    enum: UserRole,
    example: UserRole.USER,
    enumName: 'UserRole',
  })
  role: UserRole;

  @ApiProperty({
    description: 'Дата и время создания записи пользователя',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Дата и время последнего обновления записи пользователя',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  updatedAt: Date;
}
