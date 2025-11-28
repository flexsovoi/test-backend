import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { ProductResponseDto } from '../dto/product-response.dto';

export function ApiUpdateProduct() {
  return applyDecorators(
    ApiOperation({
      summary: 'Обновить информацию о продукте',
      description:
        'Обновляет информацию о продукте. Все поля опциональны - можно обновить только те, которые необходимо изменить. Валидация применяется только к указанным полям.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор продукта',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Информация о продукте успешно обновлена',
      type: ProductResponseDto,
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
      description: 'Невалидные данные для обновления',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            type: 'array',
            items: { type: 'string' },
            example: ['price must not be less than 0'],
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
  );
}
