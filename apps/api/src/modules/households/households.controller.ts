import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { HouseholdsService } from './households.service';

@Controller('households')
@UseGuards(SupabaseAuthGuard)
export class HouseholdsController extends ResourceController<HouseholdsService> {
  constructor(householdsService: HouseholdsService) {
    super(householdsService);
  }
}
