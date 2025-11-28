import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { ProductResponseDto } from '../dto/product-response.dto';

export function ApiCreateProduct() {
  return applyDecorators(
    ApiOperation({
      summary: 'Создать новый продукт',
      description:
        'Создает новый продукт в каталоге. Все поля, кроме description и category, являются обязательными. Цена и количество на складе должны быть неотрицательными числами.',
    }),
    ApiCreatedResponse({
      description: 'Продукт успешно создан',
      type: ProductResponseDto,
    }),
    ApiBadRequestResponse({
      description:
        'Невалидные данные запроса. Возможные причины: название слишком короткое/длинное, цена отрицательная, количество на складе отрицательное',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 400 },
          message: {
            type: 'array',
            items: { type: 'string' },
            example: [
              'name must be longer than or equal to 3 characters',
              'price must not be less than 0',
            ],
          },
          error: { type: 'string', example: 'Bad Request' },
        },
      },
    }),
  );
}
