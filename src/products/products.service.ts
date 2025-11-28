import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Op, Transaction } from 'sequelize';
import { PRODUCT_REPOSITORY } from './constants';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './models/product.model';

@Injectable()
export class ProductsService {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private productModel: typeof Product,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.productModel.create(createProductDto);
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.findAll({
      order: [['createdAt', 'DESC']],
    });
  }

  async findOne(id: number, transaction?: Transaction): Promise<Product> {
    const product = await this.productModel.findByPk(id, {
      lock: transaction ? transaction.LOCK.UPDATE : undefined,
      transaction,
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
    transaction?: Transaction,
  ): Promise<Product> {
    const product = await this.findOne(id, transaction);

    await product.update(updateProductDto);

    return this.findOne(id, transaction);
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await product.destroy();
  }

  async decreaseStock(
    productId: number,
    quantity: number,
    transaction?: Transaction,
  ): Promise<Product> {
    const product = await this.findOne(productId, transaction);
    if (product.stock < quantity) {
      throw new BadRequestException('Insufficient stock');
    }
    await product.update({ stock: product.stock - quantity }, { transaction });
    return product;
  }

  async increaseStock(
    productId: number,
    quantity: number,
    transaction?: Transaction,
  ): Promise<Product> {
    const product = await this.findOne(productId, transaction);
    await product.update({ stock: product.stock + quantity }, { transaction });
    return product;
  }

  async searchByName(name: string): Promise<Product[]> {
    const searchCondition = [Op.like, 'name', `%${name}%`];
    return this.productModel.findAll({ where: searchCondition } as any);
  }
}
