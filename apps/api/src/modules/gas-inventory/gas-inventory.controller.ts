import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { GasInventoryService } from './gas-inventory.service';

@Controller('gas-inventory')
@UseGuards(SupabaseAuthGuard)
export class GasInventoryController extends ResourceController<GasInventoryService> {
  constructor(gasInventoryService: GasInventoryService) {
    super(gasInventoryService);
  }
}
