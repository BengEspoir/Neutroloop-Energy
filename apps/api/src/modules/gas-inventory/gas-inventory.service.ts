import { Injectable } from '@nestjs/common';
import { SupabaseResourceService } from '../../common/http/supabase-resource.service';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class GasInventoryService extends SupabaseResourceService {
  constructor(supabase: SupabaseService) {
    super(supabase, {
      sharedRead: true,
      table: 'gas_inventory_items',
      writeRoles: ['admin', 'super_admin', 'station_manager'],
    });
  }
}
