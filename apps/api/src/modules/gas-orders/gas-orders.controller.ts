import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { GasOrdersService } from './gas-orders.service';

@Controller('gas-orders')
@UseGuards(SupabaseAuthGuard)
export class GasOrdersController extends ResourceController<GasOrdersService> {
  constructor(gasOrdersService: GasOrdersService) {
    super(gasOrdersService);
  }
}
