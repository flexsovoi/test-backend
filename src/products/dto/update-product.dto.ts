import { PartialType } from '@nestjs/mapped-types';
import { IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  ProductCategoryField,
  ProductDescriptionField,
  ProductNameField,
  ProductPriceField,
  ProductStockField,
} from '../decorators';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  @ApiPropertyOptional({
    description:
      'Обновленное название продукта. Должно быть уникальным и содержать от 3 до 200 символов',
    example: 'Смартфон Samsung Galaxy S23 Ultra',
    type: String,
    minLength: 3,
    maxLength: 200,
  })
  @IsOptional()
  @ProductNameField()
  name?: string;

  @ApiPropertyOptional({
    description: 'Обновленное описание продукта',
    example:
      'Флагманский смартфон с процессором Snapdragon 8 Gen 2, камерой 200 МП, батареей 5000 мАч и поддержкой S Pen',
    type: String,
    minLength: 3,
    maxLength: 1000,
  })
  @IsOptional()
  @ProductDescriptionField()
  description?: string;

  @ApiPropertyOptional({
    description: 'Обновленная цена продукта в рублях',
    example: 99999.99,
    type: Number,
    minimum: 0,
    maximum: 999999.99,
    format: 'decimal',
  })
  @IsOptional()
  @ProductPriceField()
  price?: number;

  @ApiPropertyOptional({
    description: 'Обновленное количество единиц продукта на складе',
    example: 25,
    type: Number,
    minimum: 0,
  })
  @IsOptional()
  @ProductStockField()
  stock?: number;

  @ApiPropertyOptional({
    description: 'Обновленная категория продукта',
    example: 'Смартфоны',
    type: String,
    minLength: 3,
    maxLength: 70,
  })
  @IsOptional()
  @ProductCategoryField()
  category?: string;
}
