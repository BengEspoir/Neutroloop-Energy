import { Injectable } from '@nestjs/common';
import { SupabaseResourceService } from '../../common/http/supabase-resource.service';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class DriversService extends SupabaseResourceService {
  constructor(supabase: SupabaseService) {
    super(supabase, {
      ownerColumn: 'user_id',
      table: 'drivers',
      writeRoles: ['admin', 'super_admin'],
    });
  }
}
