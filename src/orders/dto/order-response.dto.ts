import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserResponseDto } from '../../users/dto/user-response.dto';
import { OrderStatus } from '../types';
import { OrderItemResponseDto } from './order-item-response.dto';

export class OrderResponseDto {
  @ApiProperty({
    description: 'Уникальный идентификатор заказа',
    example: 1,
    type: Number,
  })
  id: number;

  @ApiProperty({
    description: 'ID пользователя, создавшего заказ',
    example: 1,
    type: Number,
  })
  userId: number;

  @ApiProperty({
    description: 'Информация о пользователе, создавшем заказ',
    type: UserResponseDto,
  })
  user: UserResponseDto;

  @ApiProperty({
    description: 'Текущий статус заказа',
    enum: OrderStatus,
    example: OrderStatus.PENDING,
    enumName: 'OrderStatus',
  })
  status: OrderStatus;

  @ApiProperty({
    description: 'Общая стоимость заказа в рублях',
    example: 179999.98,
    type: Number,
    format: 'decimal',
  })
  total: number;

  @ApiPropertyOptional({
    description: 'Адрес доставки заказа',
    example: 'г. Москва, ул. Ленина, д. 10, кв. 5',
    type: String,
    nullable: true,
  })
  shippingAddress?: string;

  @ApiProperty({
    description: 'Список товаров в заказе',
    type: [OrderItemResponseDto],
  })
  items: OrderItemResponseDto[];

  @ApiProperty({
    description: 'Дата и время создания заказа',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Дата и время последнего обновления заказа',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  updatedAt: Date;
}
