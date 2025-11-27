export const USER_VALIDATION_ERRORS = {
  PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters long',
  PASSWORD_MAX_LENGTH: 'Password must not exceed 128 characters',
  PASSWORD_LOWERCASE: 'Password must contain at least one lowercase letter',
  PASSWORD_UPPERCASE: 'Password must contain at least one uppercase letter',
  PASSWORD_NUMBER: 'Password must contain at least one number',
  FIRST_NAME_ALLOWED_CHARS:
    'First name must contain only letters, spaces, hyphens and apostrophes',
  LAST_NAME_MIN_LENGTH: 'Last name must be at least 2 characters long',
  LAST_NAME_MAX_LENGTH: 'Last name must not exceed 50 characters',
  LAST_NAME_ALLOWED_CHARS:
    'Last name must contain only letters, spaces, hyphens and apostrophes',
} as const;
