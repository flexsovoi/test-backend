import { IsEnum, IsOptional, IsString } from 'class-validator';
import { OrderStatus } from '../types';

export class UpdateOrderDto {
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @IsOptional()
  @IsString()
  shippingAddress?: string;
}
