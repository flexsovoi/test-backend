import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { UserResponseDto } from '../dto/user-response.dto';

export function ApiUpdateUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Обновить информацию о пользователе',
      description:
        'Обновляет информацию о пользователе. Можно обновить email, имя, фамилию и/или пароль. Если указан новый пароль, он будет автоматически захеширован. Все поля опциональны.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор пользователя',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Информация о пользователе успешно обновлена',
      type: UserResponseDto,
    }),
    ApiNotFoundResponse({
      description: 'Пользователь с указанным ID не найден',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 404 },
          message: { type: 'string', example: 'User with ID 1 not found' },
          error: { type: 'string', example: 'Not Found' },
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Невалидные данные для обновления',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            type: 'array',
            items: { type: 'string' },
            example: ['email must be an email'],
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
  );
}
