import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

export function ApiRemoveOrder() {
  return applyDecorators(
    ApiOperation({
      summary: 'Удалить заказ',
      description:
        'Удаляет заказ из системы по его уникальному идентификатору. Внимание: это действие необратимо.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор заказа',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Заказ успешно удален',
      schema: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Order deleted successfully' },
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Заказ с указанным ID не найден',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 404 },
          message: { type: 'string', example: 'Order with ID 1 not found' },
          error: { type: 'string', example: 'Not Found' },
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Невалидный ID заказа',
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
