import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class OrderItemDto {
  @ApiProperty({
    description: 'ID продукта, который добавляется в заказ',
    example: 1,
    type: Number,
    minimum: 1,
  })
  @IsInt()
  productId: number;

  @ApiProperty({
    description: 'Количество единиц продукта в заказе',
    example: 2,
    type: Number,
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({
    description:
      'Массив товаров в заказе. Каждый элемент содержит productId и quantity',
    type: [OrderItemDto],
    example: [
      { productId: 1, quantity: 2 },
      { productId: 3, quantity: 1 },
    ],
    minItems: 1,
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ApiPropertyOptional({
    description:
      'Адрес доставки заказа. Если не указан, будет использован адрес по умолчанию',
    example: 'г. Москва, ул. Ленина, д. 10, кв. 5',
    type: String,
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  shippingAddress?: string;
}
