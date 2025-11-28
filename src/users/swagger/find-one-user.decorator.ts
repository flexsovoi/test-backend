import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { UserResponseDto } from '../dto/user-response.dto';

export function ApiFindOneUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Получить пользователя по ID',
      description:
        'Возвращает информацию о пользователе по его уникальному идентификатору. Пароль исключен из ответа.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор пользователя',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Пользователь найден',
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
