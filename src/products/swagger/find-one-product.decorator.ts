import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { ProductResponseDto } from '../dto/product-response.dto';

export function ApiFindOneProduct() {
  return applyDecorators(
    ApiOperation({
      summary: 'Получить продукт по ID',
      description:
        'Возвращает полную информацию о продукте по его уникальному идентификатору.',
    }),
    ApiParam({
      name: 'id',
      description: 'Уникальный идентификатор продукта',
      type: Number,
      example: 1,
    }),
    ApiOkResponse({
      description: 'Продукт найден',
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
