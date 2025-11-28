import { applyDecorators } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ProductResponseDto } from '../dto/product-response.dto';

export function ApiFindAllProducts() {
  return applyDecorators(
    ApiOperation({
      summary: 'Получить список продуктов или выполнить поиск',
      description:
        'Возвращает список всех продуктов, отсортированных по дате создания (новые первыми). Если указан параметр search, выполняет поиск продуктов по названию (частичное совпадение, без учета регистра).',
    }),
    ApiQuery({
      name: 'search',
      required: false,
      description: 'Поисковый запрос для фильтрации продуктов по названию',
      type: String,
      example: 'Samsung',
    }),
    ApiOkResponse({
      description: 'Список продуктов успешно получен',
      type: [ProductResponseDto],
    }),
  );
}
