import { Injectable } from '@nestjs/common';
import { SupabaseResourceService } from '../../common/http/supabase-resource.service';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class WastePickupsService extends SupabaseResourceService {
  constructor(supabase: SupabaseService) {
    super(supabase, {
      ownerColumn: 'requested_by',
      table: 'waste_pickups',
      writeRoles: ['driver'],
    });
  }
}
