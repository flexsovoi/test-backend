import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ProductCategoryField,
  ProductDescriptionField,
  ProductNameField,
  ProductPriceField,
  ProductStockField,
} from '../decorators';

export class CreateProductDto {
  @ApiProperty({
    description:
      'Название продукта. Должно быть уникальным и содержать от 3 до 200 символов',
    example: 'Смартфон Samsung Galaxy S23',
    type: String,
    minLength: 3,
    maxLength: 200,
  })
  @ProductNameField()
  name: string;

  @ApiPropertyOptional({
    description:
      'Подробное описание продукта. Может содержать характеристики, особенности и другую информацию',
    example:
      'Флагманский смартфон с процессором Snapdragon 8 Gen 2, камерой 200 МП и батареей 5000 мАч',
    type: String,
    minLength: 3,
    maxLength: 1000,
  })
  @ProductDescriptionField()
  description?: string;

  @ApiProperty({
    description:
      'Цена продукта в рублях. Должна быть положительным числом от 0 до 999999.99',
    example: 89999.99,
    type: Number,
    minimum: 0,
    maximum: 999999.99,
    format: 'decimal',
  })
  @ProductPriceField()
  price: number;

  @ApiProperty({
    description:
      'Количество единиц продукта на складе. Не может быть отрицательным числом',
    example: 15,
    type: Number,
    minimum: 0,
  })
  @ProductStockField()
  stock: number;

  @ApiPropertyOptional({
    description: 'Категория продукта для удобной группировки и фильтрации',
    example: 'Электроника',
    type: String,
    minLength: 3,
    maxLength: 70,
  })
  @ProductCategoryField()
  category?: string;
}
