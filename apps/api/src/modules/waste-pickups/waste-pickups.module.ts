import { Module } from '@nestjs/common';
import { WastePickupsController } from './waste-pickups.controller';
import { WastePickupsService } from './waste-pickups.service';

@Module({
  controllers: [WastePickupsController],
  providers: [WastePickupsService]
})
export class WastePickupsModule {}
