import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrdersService } from './orders.service';
import {
  ApiCancelOrder,
  ApiCreateOrder,
  ApiFindAllOrders,
  ApiFindOneOrder,
  ApiRemoveOrder,
  ApiUpdateOrder,
} from './swagger';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  @ApiCreateOrder()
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
  @ApiFindAllOrders()
  findAll(@Request() req: { userId: number }) {
    if (!req.userId) {
      throw new BadRequestException('User ID is required');
    }
    return this.ordersService.findAll(req.userId);
  }

  @Get(':id')
  @ApiFindOneOrder()
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id')
  @ApiUpdateOrder()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiRemoveOrder()
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.remove(id);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  @ApiCancelOrder()
  cancel(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: { userId: number },
  ) {
    const userId = req.userId;
    return this.ordersService.cancelOrder(id, userId);
  }
}
