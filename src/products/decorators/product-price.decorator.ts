import { applyDecorators } from '@nestjs/common';
import { IsNumber, Max, Min } from 'class-validator';

export const ProductPriceField = (): PropertyDecorator =>
  applyDecorators(IsNumber(), Min(0), Max(999_999.99));
