import { BadRequestException, Injectable } from '@nestjs/common';
import type { AuthenticatedUser } from '../../common/auth/authenticated-user';
import { isAdminRole } from '../../common/auth/authenticated-user';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class ReportsService {
  constructor(private readonly supabase: SupabaseService) {}

  async summary(user: AuthenticatedUser) {
    const tables = [
      'profiles',
      'households',
      'partners',
      'waste_pickups',
      'gas_orders',
      'gas_inventory_items',
      'stations',
      'payments',
    ];

    const entries = await Promise.all(
      tables.map(async (table) => {
        const { count, error } = await this.supabase.admin
          .from(table)
          .select('*', { count: 'exact', head: true });

        if (error) {
          throw new BadRequestException(error.message);
        }

        return [table, count ?? 0] as const;
      }),
    );

    return {
      generatedAt: new Date().toISOString(),
      role: user.role,
      totals: Object.fromEntries(entries),
    };
  }

  async activity(user: AuthenticatedUser) {
    let request = this.supabase.admin
      .from('activity_events')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (!isAdminRole(user.role)) {
      request = request.eq('actor_id', user.id);
    }

    const { data, error } = await request;

    if (error) {
      throw new BadRequestException(error.message);
    }

    return data ?? [];
  }
}
