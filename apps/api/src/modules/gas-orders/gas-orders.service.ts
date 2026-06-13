import { Injectable } from '@nestjs/common';
import { SupabaseResourceService } from '../../common/http/supabase-resource.service';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class GasOrdersService extends SupabaseResourceService {
  constructor(supabase: SupabaseService) {
    super(supabase, {
      ownerColumn: 'customer_id',
      table: 'gas_orders',
      writeRoles: ['station_manager'],
    });
  }
}
