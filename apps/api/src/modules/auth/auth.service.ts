import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import type { User } from '@supabase/supabase-js';
import type { Role } from '@neutroloop/shared';
import { SupabaseService } from '../../database/supabase.service';
import type { AuthenticatedUser } from '../../common/auth/authenticated-user';
import { apiRoleValues, resolveApiRole } from '../../common/auth/authenticated-user';
import { optionalStringField, requireObjectBody, requireStringField } from '../../common/http/request-body';
import type { JsonRecord } from '../../common/http/request-body';

@Injectable()
export class AuthService {
  constructor(private readonly supabase: SupabaseService) {}

  async register(body: unknown) {
    const payload = requireObjectBody(body);
    const email = requireStringField(payload, 'email').toLowerCase();
    const password = requireStringField(payload, 'password');
    const fullName = optionalStringField(payload, 'fullName') ?? optionalStringField(payload, 'name');
    const role = this.parseRequestedRole(payload.role);

    const { data, error } = await this.supabase.public.auth.signUp({
      email,
      password,
      options: {
        data: {
          fullName,
        },
      },
    });

    if (error) {
      throw new BadRequestException(error.message);
    }

    if (!data.user) {
      throw new BadRequestException('Supabase did not return a user for this registration.');
    }

    await this.supabase.admin.auth.admin.updateUserById(data.user.id, {
      app_metadata: {
        ...(data.user.app_metadata ?? {}),
        role,
      },
    });

    const profile = await this.ensureProfile(data.user, role, fullName);

    return {
      profile,
      session: data.session,
      user: this.toAuthenticatedUser(data.user, role),
    };
  }

  async login(body: unknown) {
    const payload = requireObjectBody(body);
    const email = requireStringField(payload, 'email').toLowerCase();
    const password = requireStringField(payload, 'password');

    const { data, error } = await this.supabase.public.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user || !data.session) {
      throw new UnauthorizedException(error?.message ?? 'Invalid login credentials.');
    }

    const role = resolveApiRole(data.user.app_metadata?.role);
    const profile = await this.ensureProfile(data.user, role);

    return {
      profile,
      session: data.session,
      user: this.toAuthenticatedUser(data.user, role),
    };
  }

  async forgotPassword(body: unknown) {
    const payload = requireObjectBody(body);
    const email = requireStringField(payload, 'email').toLowerCase();
    const redirectTo = process.env.SUPABASE_PASSWORD_RESET_REDIRECT_URL?.trim();

    const { error } = await this.supabase.public.auth.resetPasswordForEmail(email, {
      redirectTo: redirectTo || undefined,
    });

    if (error) {
      throw new BadRequestException(error.message);
    }

    return {
      message: 'If an account exists for that email, Supabase will send password reset instructions.',
    };
  }

  async getCurrentUser(user: AuthenticatedUser) {
    const profile = await this.getProfile(user.id);

    return {
      profile,
      user,
    };
  }

  async ensureProfile(user: User, role: Role, fullName?: string) {
    const userMetadata = toRecord(user.user_metadata);
    const profilePayload = {
      email: user.email ?? '',
      full_name: fullName ?? readString(userMetadata.fullName) ?? readString(userMetadata.name),
      id: user.id,
      role,
      status: 'active',
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await this.supabase.admin
      .from('profiles')
      .upsert(profilePayload, { onConflict: 'id' })
      .select('*')
      .single();

    if (error) {
      throw new BadRequestException(error.message);
    }

    return data;
  }

  private async getProfile(userId: string) {
    const { data, error } = await this.supabase.admin
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      throw new BadRequestException(error.message);
    }

    return data;
  }

  private parseRequestedRole(value: unknown): Role {
    const role = resolveApiRole(value);

    if (!apiRoleValues.includes(role)) {
      return 'household';
    }

    return role;
  }

  private toAuthenticatedUser(user: User, fallbackRole: Role): AuthenticatedUser {
    return {
      appMetadata: user.app_metadata ?? {},
      email: user.email ?? null,
      id: user.id,
      role: resolveApiRole(user.app_metadata?.role ?? fallbackRole),
      userMetadata: user.user_metadata ?? {},
    };
  }
}

function toRecord(value: unknown): JsonRecord {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as JsonRecord;
  }

  return {};
}

function readString(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}
