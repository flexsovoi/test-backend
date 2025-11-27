import { applyDecorators } from '@nestjs/common';
import { IsNumber, Min } from 'class-validator';

export const ProductStockField = (): PropertyDecorator =>
  applyDecorators(IsNumber(), Min(0));
