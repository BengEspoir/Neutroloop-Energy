import { Module } from '@nestjs/common';
import { GasOrdersController } from './gas-orders.controller';
import { GasOrdersService } from './gas-orders.service';

@Module({
  controllers: [GasOrdersController],
  providers: [GasOrdersService]
})
export class GasOrdersModule {}
