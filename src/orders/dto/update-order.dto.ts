import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { OrderStatus } from '../types';

export class UpdateOrderDto {
  @ApiPropertyOptional({
    description: 'Новый статус заказа',
    enum: OrderStatus,
    example: OrderStatus.PROCESSING,
    enumName: 'OrderStatus',
  })
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @ApiPropertyOptional({
    description: 'Обновленный адрес доставки заказа',
    example: 'г. Санкт-Петербург, пр. Невский, д. 25, кв. 12',
    type: String,
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  shippingAddress?: string;
}
