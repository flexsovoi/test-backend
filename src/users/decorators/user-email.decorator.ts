import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsEmail, MaxLength } from 'class-validator';

export const UserEmailField = (): PropertyDecorator =>
  applyDecorators(
    IsEmail(),
    MaxLength(255),
    Transform(({ value }) => {
      if (typeof value === 'string') {
        return value.toLowerCase().trim();
      }
      return value;
    }),
  );
