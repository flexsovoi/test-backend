import { PartialType } from '@nestjs/mapped-types';
import { IsOptional } from 'class-validator';
import {
  ProductCategoryField,
  ProductDescriptionField,
  ProductNameField,
  ProductPriceField,
  ProductStockField,
} from '../decorators';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  @IsOptional()
  @ProductNameField()
  name?: string;

  @IsOptional()
  @ProductDescriptionField()
  description?: string;

  @IsOptional()
  @ProductPriceField()
  price?: number;

  @IsOptional()
  @ProductStockField()
  stock?: number;

  @IsOptional()
  @ProductCategoryField()
  category?: string;
}
