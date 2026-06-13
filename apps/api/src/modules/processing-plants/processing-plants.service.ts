import { Injectable } from '@nestjs/common';
import { SupabaseResourceService } from '../../common/http/supabase-resource.service';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class ProcessingPlantsService extends SupabaseResourceService {
  constructor(supabase: SupabaseService) {
    super(supabase, {
      sharedRead: true,
      table: 'processing_plants',
      writeRoles: ['admin', 'super_admin'],
    });
  }
}
