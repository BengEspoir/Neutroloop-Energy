import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient, User } from '@supabase/supabase-js';
import { getSupabaseConfig } from '../config/supabase.config';

@Injectable()
export class SupabaseService {
  private adminClient?: SupabaseClient;
  private publicClient?: SupabaseClient;

  get admin() {
    if (!this.adminClient) {
      const config = this.readConfig();
      this.adminClient = createClient(config.url, config.serviceRoleKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });
    }

    return this.adminClient;
  }

  get public() {
    if (!this.publicClient) {
      const config = this.readConfig();
      this.publicClient = createClient(config.url, config.anonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });
    }

    return this.publicClient;
  }

  async getUserFromAccessToken(accessToken: string): Promise<User> {
    const { data, error } = await this.admin.auth.getUser(accessToken);

    if (error || !data.user) {
      throw new UnauthorizedException('Invalid or expired Supabase access token.');
    }

    return data.user;
  }

  private readConfig() {
    try {
      return getSupabaseConfig();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Supabase configuration is invalid.';
      throw new InternalServerErrorException(message);
    }
  }
}
