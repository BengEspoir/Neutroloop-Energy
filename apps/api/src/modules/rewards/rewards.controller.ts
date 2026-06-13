import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { RewardsService } from './rewards.service';

@Controller('rewards')
@UseGuards(SupabaseAuthGuard)
export class RewardsController extends ResourceController<RewardsService> {
  constructor(rewardsService: RewardsService) {
    super(rewardsService);
  }
}
