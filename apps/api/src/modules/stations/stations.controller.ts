import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { StationsService } from './stations.service';

@Controller('stations')
@UseGuards(SupabaseAuthGuard)
export class StationsController extends ResourceController<StationsService> {
  constructor(stationsService: StationsService) {
    super(stationsService);
  }
}
