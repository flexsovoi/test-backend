import { applyDecorators } from '@nestjs/common';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { USER_VALIDATION_ERRORS } from '../constants';

export const UserPasswordField = (): PropertyDecorator =>
  applyDecorators(
    IsString(),
    MinLength(8, { message: USER_VALIDATION_ERRORS.PASSWORD_MIN_LENGTH }),
    MaxLength(128, { message: USER_VALIDATION_ERRORS.PASSWORD_MAX_LENGTH }),
    Matches(/(?=.*[a-z])/, {
      message: USER_VALIDATION_ERRORS.PASSWORD_LOWERCASE,
    }),
    Matches(/(?=.*[A-Z])/, {
      message: USER_VALIDATION_ERRORS.PASSWORD_UPPERCASE,
    }),
    Matches(/(?=.*\d)/, {
      message: USER_VALIDATION_ERRORS.PASSWORD_NUMBER,
    }),
  );
