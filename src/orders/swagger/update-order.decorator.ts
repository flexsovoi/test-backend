import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { OrderResponseDto } from '../dto/order-response.dto';

export function ApiUpdateOrder() {
  return applyDecorators(
    ApiOperation({
      summary: 'Обновить заказ',
      description:
        'Обновляет информацию о заказе. Можно изменить статус заказа и/или адрес доставки. Все поля опциональны.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор заказа',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Заказ успешно обновлен',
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
      description: 'Невалидные данные для обновления',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            type: 'array',
            items: { type: 'string' },
            example: [
              'status must be one of the following values: pending, processing, shipped, delivered, cancelled',
            ],
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
  );
}
