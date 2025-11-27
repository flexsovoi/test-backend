import { ORDER_ITEM_REPOSITORY, ORDER_REPOSITORY } from './constants';
import { OrderItem } from './models/order-item.model';
import { Order } from './models/order.model';

export const ordersProviders = [
  {
    provide: ORDER_REPOSITORY,
    useValue: Order,
  },
  {
    provide: ORDER_ITEM_REPOSITORY,
    useValue: OrderItem,
  },
];
