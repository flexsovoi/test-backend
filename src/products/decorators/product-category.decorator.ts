import { applyDecorators } from '@nestjs/common';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export const ProductCategoryField = (): PropertyDecorator =>
  applyDecorators(IsOptional(), IsString(), MinLength(3), MaxLength(70));
