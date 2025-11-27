import { ConfigService } from '@nestjs/config';
import { Sequelize } from 'sequelize-typescript';
import { OrderItem } from '../orders/models/order-item.model';
import { Order } from '../orders/models/order.model';
import { Product } from '../products/models/product.model';
import { User } from '../users/models/user.model';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async (configService: ConfigService) => {
      const sequelize = new Sequelize({
        dialect: 'postgres',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
      });

      sequelize.addModels([User, Product, Order, OrderItem]);
      await sequelize.sync();

      return sequelize;
    },
    inject: [ConfigService],
  },
];
