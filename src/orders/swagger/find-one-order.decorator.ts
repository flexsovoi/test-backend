import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { OrderResponseDto } from '../dto/order-response.dto';

export function ApiFindOneOrder() {
  return applyDecorators(
    ApiOperation({
      summary: 'Получить заказ по ID',
      description:
        'Возвращает полную информацию о заказе по его уникальному идентификатору. Включает информацию о пользователе (без пароля) и список всех товаров в заказе.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор заказа',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Заказ найден',
      type: OrderResponseDto,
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
