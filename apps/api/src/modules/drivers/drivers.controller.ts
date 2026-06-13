import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { DriversService } from './drivers.service';

@Controller('drivers')
@UseGuards(SupabaseAuthGuard)
export class DriversController extends ResourceController<DriversService> {
  constructor(driversService: DriversService) {
    super(driversService);
  }
}
