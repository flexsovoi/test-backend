import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Transaction } from 'sequelize';
import { ProductsService } from '../products/products.service';
import { ORDER_ITEM_REPOSITORY, ORDER_REPOSITORY } from './constants';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderItem } from './models/order-item.model';
import { Order } from './models/order.model';
import { OrderStatus } from './types';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private orderModel: typeof Order,
    @Inject(ORDER_ITEM_REPOSITORY)
    private orderItemModel: typeof OrderItem,
    private productsService: ProductsService,
  ) {}

  async create(userId: number, createOrderDto: CreateOrderDto): Promise<Order> {
    const { items, shippingAddress } = createOrderDto;
    if (!items || items.length === 0) {
      throw new BadRequestException('Order must have at least one item');
    }
    const transaction = await this.orderModel.sequelize.transaction();
    try {
      let total = 0;
      const productUpdates = [];

      for (const item of items) {
        const product = await this.productsService.findOne(
          item.productId,
          transaction,
        );

        if (product.stock < item.quantity) {
          throw new BadRequestException(
            `Insufficient stock for product ${product.name}`,
          );
        }

        const itemTotal = product.price * item.quantity;
        total += itemTotal;

        productUpdates.push({
          product,
          newStock: product.stock - item.quantity,
          itemData: {
            productId: item.productId,
            quantity: item.quantity,
            price: product.price,
          },
        });
      }

      const order = await this.orderModel.create(
        {
          total,
          status: OrderStatus.PENDING,
          shippingAddress: shippingAddress || '',
          userId,
        },
        { transaction },
      );

      for (const update of productUpdates) {
        await this.orderItemModel.create(
          {
            orderId: order.id,
            productId: update.itemData.productId,
            quantity: update.itemData.quantity,
            price: update.itemData.price,
          },
          { transaction },
        );

        await update.product.update(
          {
            stock: update.newStock,
          },
          { transaction },
        );
      }
      await transaction.commit();
      return await this.findOne(order.id);
    } catch (error) {
      await transaction.rollback();
      console.error('Error creating order:', error.message);
      throw error;
    }
  }

  async findAll(userId?: number): Promise<Order[]> {
    const where = userId ? { userId } : {};

    return this.orderModel.findAll({
      where,
      include: [
        {
          association: 'user',
          attributes: { exclude: ['password'] },
        },
        {
          association: 'items',
        },
      ],
      order: [['createdAt', 'DESC']],
    });
  }

  async findOne(id: number, transaction?: Transaction): Promise<Order> {
    const order = await this.orderModel.findByPk(id, {
      include: [
        {
          association: 'user',
          attributes: { exclude: ['password'] },
        },
        {
          association: 'items',
        },
      ],
      transaction,
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.findOne(id);

    await order.update(updateOrderDto);

    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const order = await this.findOne(id);

    await order.destroy();
  }

  async cancelOrder(id: number, userId: number): Promise<Order> {
    const transaction = await this.orderModel.sequelize.transaction();
    try {
      const order = await this.findOne(id, transaction);
      if (!order) {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }
      if (order.userId !== userId) {
        throw new ForbiddenException('You cannot cancel this order');
      }

      if (
        order.status === OrderStatus.DELIVERED ||
        order.status === OrderStatus.SHIPPED
      ) {
        throw new BadRequestException(
          'Cannot cancel shipped or delivered order',
        );
      }
      if (order.status === OrderStatus.CANCELLED) {
        throw new BadRequestException('Order already cancelled');
      }
      for (const item of order.items) {
        await this.productsService.increaseStock(
          item.productId,
          item.quantity,
          transaction,
        );
      }
      await order.update({ status: OrderStatus.CANCELLED }, { transaction });
      await transaction.commit();
      return await this.findOne(id, transaction);
    } catch (error) {
      await transaction.rollback();
      console.error('Error canceling order:', error.message);
      throw error;
    }
  }
}
