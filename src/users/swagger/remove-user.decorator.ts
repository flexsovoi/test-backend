import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

export function ApiRemoveUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Удалить пользователя',
      description:
        'Удаляет пользователя из системы по его уникальному идентификатору.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор пользователя',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Пользователь успешно удален',
      schema: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'User deleted successfully' },
        },
      },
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
      description: 'Невалидный ID пользователя',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            type: 'string',
            example: 'Validation failed (numeric string is expected)',
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
  );
}
