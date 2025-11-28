import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({
    description: 'Уникальный идентификатор продукта',
    example: 1,
    type: Number,
  })
  id: number;

  @ApiProperty({
    description: 'Название продукта',
    example: 'Смартфон Samsung Galaxy S23',
    type: String,
  })
  name: string;

  @ApiPropertyOptional({
    description: 'Описание продукта',
    example: 'Флагманский смартфон с процессором Snapdragon 8 Gen 2',
    type: String,
    nullable: true,
  })
  description?: string;

  @ApiProperty({
    description: 'Цена продукта в рублях',
    example: 89999.99,
    type: Number,
    format: 'decimal',
  })
  price: number;

  @ApiProperty({
    description: 'Количество единиц продукта на складе',
    example: 15,
    type: Number,
  })
  stock: number;

  @ApiPropertyOptional({
    description: 'Категория продукта',
    example: 'Электроника',
    type: String,
    nullable: true,
  })
  category?: string;

  @ApiProperty({
    description: 'Дата и время создания записи продукта',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Дата и время последнего обновления записи продукта',
    example: '2024-01-15T10:30:00.000Z',
    type: Date,
  })
  updatedAt: Date;
}
