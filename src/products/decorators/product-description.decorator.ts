import { applyDecorators } from '@nestjs/common';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export const ProductDescriptionField = (): PropertyDecorator =>
  applyDecorators(IsOptional(), IsString(), MinLength(3), MaxLength(1000));
