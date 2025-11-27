import { applyDecorators } from '@nestjs/common';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export const ProductNameField = (): PropertyDecorator =>
  applyDecorators(IsString(), IsNotEmpty(), MinLength(3), MaxLength(200));
