import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { PartnersService } from './partners.service';

@Controller('partners')
@UseGuards(SupabaseAuthGuard)
export class PartnersController extends ResourceController<PartnersService> {
  constructor(partnersService: PartnersService) {
    super(partnersService);
  }
}
