import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiForbiddenResponse,
  ApiHeader,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { OrderResponseDto } from '../dto/order-response.dto';

export function ApiCancelOrder() {
  return applyDecorators(
    ApiOperation({
      summary: 'Отменить заказ',
      description:
        'Отменяет заказ текущего пользователя. Требует заголовок x-user-id с ID пользователя. Можно отменить только заказы со статусом "pending" или "processing". Заказы со статусом "shipped" или "delivered" отменить нельзя. При отмене заказа количество товаров на складе автоматически восстанавливается. Все операции выполняются в транзакции.',
    }),
    ApiHeader({
      name: 'x-user-id',
      description:
        'ID пользователя, отменяющего заказ. Должен быть валидным числом и существовать в системе',
      required: true,
      example: 1,
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор заказа для отмены',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Заказ успешно отменен',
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
      description:
        'Невозможно отменить заказ. Возможные причины: заказ уже отменен, заказ уже отправлен или доставлен',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            oneOf: [
              {
                type: 'string',
                example: 'Cannot cancel shipped or delivered order',
              },
              { type: 'string', example: 'Order already cancelled' },
            ],
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
    ApiForbiddenResponse({
      description:
        'Пользователь не имеет права отменить этот заказ (заказ принадлежит другому пользователю)',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 403 },
          message: { type: 'string', example: 'You cannot cancel this order' },
          error: { type: 'string', example: 'Forbidden' },
        },
      },
    }),
  );
}
