import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { UserResponseDto } from '../dto/user-response.dto';

export function ApiCreateUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Создать нового пользователя',
      description:
        'Создает нового пользователя в системе. Email должен быть уникальным. Пароль автоматически хешируется. Имя и фамилия автоматически форматируются с заглавной буквы.',
    }),
    ApiCreatedResponse({
      description: 'Пользователь успешно создан',
      type: UserResponseDto,
    }),
    ApiBadRequestResponse({
      description:
        'Невалидные данные запроса. Возможные причины: неверный формат email, пароль не соответствует требованиям, имя/фамилия содержат недопустимые символы',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            type: 'array',
            items: { type: 'string' },
            example: [
              'email must be an email',
              'password must be longer than or equal to 8 characters',
            ],
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
    ApiConflictResponse({
      description: 'Пользователь с таким email уже существует',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 409 },
          message: {
            type: 'string',
            example: 'User with this email already exists',
          },
          error: { type: 'string', example: 'Conflict' },
        },
      },
    }),
  );
}
