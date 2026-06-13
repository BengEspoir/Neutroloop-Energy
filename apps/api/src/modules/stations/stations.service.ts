import { Injectable } from '@nestjs/common';
import { SupabaseResourceService } from '../../common/http/supabase-resource.service';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class StationsService extends SupabaseResourceService {
  constructor(supabase: SupabaseService) {
    super(supabase, {
      sharedRead: true,
      table: 'stations',
      writeRoles: ['admin', 'super_admin', 'station_manager'],
    });
  }
}
