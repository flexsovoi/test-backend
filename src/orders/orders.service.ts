import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { ORDER_ITEM_REPOSITORY, ORDER_REPOSITORY } from './constants';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderItem } from './models/order-item.model';
import { Order, OrderStatus } from './models/order.model';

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
    if (!createOrderDto.items || createOrderDto.items.length === 0) {
      throw new BadRequestException('Order must have at least one item');
    }

    let total = 0;
    const orderItems = [];

    for (const item of createOrderDto.items) {
      const product = await this.productsService.findOne(item.productId);

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Insufficient stock for product ${product.name}`,
        );
      }

      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      const orderItem = await this.orderItemModel.create({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      });

      orderItems.push(orderItem);

      await this.productsService.decreaseStock(item.productId, item.quantity);
    }

    const order = await this.orderModel.create({
      userId,
      total,
      shippingAddress: createOrderDto.shippingAddress || '',
      status: OrderStatus.PENDING,
    });

    await Promise.all(
      orderItems.map((item) => item.update({ orderId: order.id })),
    );

    return this.findOne(order.id);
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

  async findOne(id: number): Promise<Order> {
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
    const order = await this.findOne(id);

    if (order.userId !== userId) {
      throw new ForbiddenException('You cannot cancel this order');
    }

    if (order.status === OrderStatus.DELIVERED) {
      throw new BadRequestException('Cannot cancel delivered order');
    }

    order.status = OrderStatus.CANCELLED;
    await order.save();

    return this.findOne(id);
  }
}
