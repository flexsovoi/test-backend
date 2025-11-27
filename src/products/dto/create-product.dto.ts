import {
  ProductCategoryField,
  ProductDescriptionField,
  ProductNameField,
  ProductPriceField,
  ProductStockField,
} from '../decorators';

export class CreateProductDto {
  @ProductNameField()
  name: string;

  @ProductDescriptionField()
  description?: string;

  @ProductPriceField()
  price: number;

  @ProductStockField()
  stock: number;

  @ProductCategoryField()
  category?: string;
}
