import {
  Inject,
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { NextFunction, Response } from 'express';
import { USER_REPOSITORY } from '../../users/constants';
import { User } from '../../users/models/user.model';
import { RequestWithUserId } from '../types/middleware.types';

@Injectable()
export class UserIdMiddleware implements NestMiddleware {
  constructor(
    @Inject(USER_REPOSITORY)
    private userModel: typeof User,
  ) {}

  async use(req: RequestWithUserId, res: Response, next: NextFunction) {
    const userId = req.headers['x-user-id'];

    if (!userId) {
      throw new UnauthorizedException(
        'User ID is required in x-user-id header',
      );
    }

    const userIdNumber = parseInt(userId as string, 10);

    if (isNaN(userIdNumber)) {
      throw new UnauthorizedException('Invalid user ID format');
    }

    // Проверка существования пользователя в БД
    const user = await this.userModel.findByPk(userIdNumber, {
      attributes: ['id'],
    });

    if (!user) {
      throw new UnauthorizedException(`User with ID ${userIdNumber} not found`);
    }

    req.userId = userIdNumber;
    next();
  }
}
