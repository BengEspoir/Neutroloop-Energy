import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { ProcessingPlantsService } from './processing-plants.service';

@Controller('processing-plants')
@UseGuards(SupabaseAuthGuard)
export class ProcessingPlantsController extends ResourceController<ProcessingPlantsService> {
  constructor(processingPlantsService: ProcessingPlantsService) {
    super(processingPlantsService);
  }
}
