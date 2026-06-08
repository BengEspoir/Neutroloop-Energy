import { Module } from '@nestjs/common';
import { GasInventoryController } from './gas-inventory.controller';
import { GasInventoryService } from './gas-inventory.service';

@Module({
  controllers: [GasInventoryController],
  providers: [GasInventoryService]
})
export class GasInventoryModule {}
