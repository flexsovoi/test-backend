import { applyDecorators } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { UserResponseDto } from '../dto/user-response.dto';

export function ApiFindAllUsers() {
  return applyDecorators(
    ApiOperation({
      summary: 'Получить список всех пользователей',
      description:
        'Возвращает список всех пользователей в системе. Пароли исключены из ответа.',
    }),
    ApiOkResponse({
      description: 'Список пользователей успешно получен',
      type: [UserResponseDto],
    }),
  );
}
