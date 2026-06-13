import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { isAdminRole } from '../../common/auth/authenticated-user';
import type { AuthenticatedUser } from '../../common/auth/authenticated-user';
import { requireObjectBody } from '../../common/http/request-body';
import { SupabaseService } from '../../database/supabase.service';

@Injectable()
export class UsersService {
  constructor(private readonly supabase: SupabaseService) {}

  async list(user: AuthenticatedUser) {
    if (!isAdminRole(user.role)) {
      throw new ForbiddenException('Only admins can list users.');
    }

    const { data, error } = await this.supabase.admin
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      throw new BadRequestException(error.message);
    }

    return data ?? [];
  }

  async getMe(user: AuthenticatedUser) {
    const { data, error } = await this.supabase.admin
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (error) {
      throw new BadRequestException(error.message);
    }

    if (!data) {
      throw new NotFoundException('Profile not found.');
    }

    return data;
  }

  async updateMe(user: AuthenticatedUser, body: unknown) {
    const payload = requireObjectBody(body);
    const safePayload = {
      address: payload.address,
      full_name: payload.fullName ?? payload.full_name,
      phone: payload.phone,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await this.supabase.admin
      .from('profiles')
      .update(safePayload)
      .eq('id', user.id)
      .select('*')
      .single();

    if (error) {
      throw new BadRequestException(error.message);
    }

    return data;
  }
}
