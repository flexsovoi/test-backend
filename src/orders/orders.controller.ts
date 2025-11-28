import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  create(
    @Request() req: { userId: number },
    @Body() createOrderDto: CreateOrderDto,
  ) {
    if (!req.userId) {
      throw new BadRequestException('User ID is required');
    }
    return this.ordersService.create(req.userId, createOrderDto);
  }

  @Get()
  findAll(@Request() req: { userId: number }) {
    if (!req.userId) {
      throw new BadRequestException('User ID is required');
    }
    return this.ordersService.findAll(req.userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.remove(id);
  }

  @Post(':id/cancel')
  cancel(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: { userId: number },
  ) {
    const userId = req.userId;
    return this.ordersService.cancelOrder(id, userId);
  }
}
