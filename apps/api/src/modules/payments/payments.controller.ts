import { Controller, UseGuards } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/auth/supabase-auth.guard';
import { ResourceController } from '../../common/http/resource.controller';
import { PaymentsService } from './payments.service';

@Controller('payments')
@UseGuards(SupabaseAuthGuard)
export class PaymentsController extends ResourceController<PaymentsService> {
  constructor(paymentsService: PaymentsService) {
    super(paymentsService);
  }
}
