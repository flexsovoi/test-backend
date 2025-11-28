import { applyDecorators } from '@nestjs/common';
import {
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { OrderResponseDto } from '../dto/order-response.dto';

export function ApiFindAllOrders() {
  return applyDecorators(
    ApiOperation({
      summary: 'Получить список заказов текущего пользователя',
      description:
        'Возвращает список всех заказов текущего пользователя, отсортированных по дате создания (новые первыми). Требует заголовок x-user-id с ID пользователя. Каждый заказ включает информацию о пользователе (без пароля) и список товаров в заказе.',
    }),
    ApiHeader({
      name: 'x-user-id',
      description:
        'ID пользователя, для которого нужно получить список заказов. Должен быть валидным числом и существовать в системе',
      required: true,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Список заказов успешно получен',
      type: [OrderResponseDto],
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
  );
}
