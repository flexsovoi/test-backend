import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiHeader,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { OrderResponseDto } from '../dto/order-response.dto';

export function ApiCreateOrder() {
  return applyDecorators(
    ApiOperation({
      summary: 'Создать новый заказ',
      description:
        'Создает новый заказ для текущего пользователя. Требует заголовок x-user-id с ID пользователя. Автоматически рассчитывает общую стоимость заказа на основе цен продуктов и количества. Уменьшает количество товаров на складе. Если товара недостаточно на складе, заказ не создается. Все операции выполняются в транзакции для обеспечения целостности данных.',
    }),
    ApiHeader({
      name: 'x-user-id',
      description:
        'ID пользователя, создающего заказ. Должен быть валидным числом и существовать в системе',
      required: true,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Заказ успешно создан',
      type: OrderResponseDto,
    }),
    ApiUnauthorizedResponse({
      description:
        'Отсутствует или невалиден заголовок x-user-id. Возможные причины: заголовок не указан, невалидный формат ID, пользователь с таким ID не найден',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 401 },
          message: {
            oneOf: [
              {
                type: 'string',
                example: 'User ID is required in x-user-id header',
              },
              { type: 'string', example: 'Invalid user ID format' },
              { type: 'string', example: 'User with ID 999 not found' },
            ],
          },
          error: { type: 'string', example: 'Unauthorized' },
        },
      },
    }),
    ApiBadRequestResponse({
      description:
        'Ошибка валидации или недостаточно товара на складе. Возможные причины: пустой список товаров, невалидные данные товаров, недостаточное количество товара на складе',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            oneOf: [
              { type: 'string', example: 'Order must have at least one item' },
              {
                type: 'string',
                example:
                  'Insufficient stock for product Смартфон Samsung Galaxy S23',
              },
              {
                type: 'array',
                items: { type: 'string' },
                example: [
                  'items must be an array',
                  'items.0.productId must be a number',
                ],
              },
            ],
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Один из указанных продуктов не найден',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 404 },
          message: { type: 'string', example: 'Product with ID 1 not found' },
          error: { type: 'string', example: 'Not Found' },
        },
      },
    }),
  );
}
