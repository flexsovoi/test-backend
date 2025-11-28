import { applyDecorators } from '@nestjs/common';
import { IsInt, Min } from 'class-validator';

export const ProductStockField = (): PropertyDecorator =>
  applyDecorators(IsInt(), Min(0));
