import { ApiProperty } from '@nestjs/swagger';

export class OrderItemResponseDto {
  @ApiProperty({
    description: 'Уникальный идентификатор элемента заказа',
    example: 1,
    type: Number,
  })
  id: number;

  @ApiProperty({
    description: 'ID заказа, к которому относится этот элемент',
    example: 1,
    type: Number,
  })
  orderId: number;

  @ApiProperty({
    description: 'ID продукта в элементе заказа',
    example: 1,
    type: Number,
  })
  productId: number;

  @ApiProperty({
    description: 'Количество единиц продукта в заказе',
    example: 2,
    type: Number,
  })
  quantity: number;

  @ApiProperty({
    description: 'Цена единицы продукта на момент создания заказа',
    example: 89999.99,
    type: Number,
    format: 'decimal',
  })
  price: number;

  @ApiProperty({
    description: 'Дата и время создания записи элемента заказа',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Дата и время последнего обновления записи элемента заказа',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  updatedAt: Date;
}
