import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { WastePickupsService } from './waste-pickups.service';

@Controller('waste-pickups')
@UseGuards(SupabaseAuthGuard)
export class WastePickupsController extends ResourceController<WastePickupsService> {
  constructor(wastePickupsService: WastePickupsService) {
    super(wastePickupsService);
  }
}
