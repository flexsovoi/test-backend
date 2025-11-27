import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { USER_VALIDATION_ERRORS } from '../constants';

const NAME_REGEX = /^(?=.*\p{L})[\p{L}\s\-']+$/u;

const simpleCapitalize = (value: string): string => {
  if (!value) {
    return value;
  }

  const lower = value.toLowerCase().trim();

  return lower.charAt(0).toUpperCase() + lower.slice(1);
};

const capitalizeTransform = () =>
  Transform(({ value }) => {
    if (typeof value === 'string') {
      return simpleCapitalize(value);
    }
    return value;
  });

export const UserFirstNameField = (): PropertyDecorator =>
  applyDecorators(
    IsString(),
    MinLength(2),
    MaxLength(50),
    Matches(NAME_REGEX, {
      message: USER_VALIDATION_ERRORS.FIRST_NAME_ALLOWED_CHARS,
    }),
    capitalizeTransform(),
  );

export const UserLastNameField = (): PropertyDecorator =>
  applyDecorators(
    IsString(),
    MinLength(2, { message: USER_VALIDATION_ERRORS.LAST_NAME_MIN_LENGTH }),
    MaxLength(50, { message: USER_VALIDATION_ERRORS.LAST_NAME_MAX_LENGTH }),
    Matches(NAME_REGEX, {
      message: USER_VALIDATION_ERRORS.LAST_NAME_ALLOWED_CHARS,
    }),
    capitalizeTransform(),
  );
