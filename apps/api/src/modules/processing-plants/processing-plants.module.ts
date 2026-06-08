import { Module } from '@nestjs/common';
import { ProcessingPlantsController } from './processing-plants.controller';
import { ProcessingPlantsService } from './processing-plants.service';

@Module({
  controllers: [ProcessingPlantsController],
  providers: [ProcessingPlantsService]
})
export class ProcessingPlantsModule {}
