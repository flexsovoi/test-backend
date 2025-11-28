import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

export function ApiRemoveProduct() {
  return applyDecorators(
    ApiOperation({
      summary: 'Удалить продукт',
      description:
        'Удаляет продукт из каталога по его уникальному идентификатору. Внимание: это действие необратимо.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор продукта',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Продукт успешно удален',
      schema: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Product deleted successfully' },
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Продукт с указанным ID не найден',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 404 },
          message: { type: 'string', example: 'Product with ID 1 not found' },
          error: { type: 'string', example: 'Not Found' },
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Невалидный ID продукта',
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
