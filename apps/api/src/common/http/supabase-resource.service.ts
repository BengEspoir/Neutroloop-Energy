import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import type { Role } from '@neutroloop/shared';
import { SupabaseService } from '../../database/supabase.service';
import type { AuthenticatedUser } from '../auth/authenticated-user';
import { isAdminRole } from '../auth/authenticated-user';
import type { JsonRecord } from './request-body';
import { requireObjectBody } from './request-body';

export type ResourceQuery = Record<string, string | string[] | undefined>;

type ResourceConfig = {
  defaultInsertValues?: (user: AuthenticatedUser) => JsonRecord;
  ownerColumn?: string;
  sharedRead?: boolean;
  table: string;
  writeRoles?: Role[];
};

@Injectable()
export abstract class SupabaseResourceService {
  protected constructor(
    protected readonly supabase: SupabaseService,
    private readonly config: ResourceConfig,
  ) {}

  async list(user: AuthenticatedUser, query: ResourceQuery = {}) {
    const limit = parseLimit(query.limit);
    let request = this.supabase.admin
      .from(this.config.table)
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (!this.canReadAll(user) && this.config.ownerColumn) {
      request = request.eq(this.config.ownerColumn, user.id);
    } else if (!this.canReadAll(user) && !this.config.ownerColumn) {
      return [];
    }

    const { data, error } = await request;
    this.throwIfError(error?.message);
    return data ?? [];
  }

  async findOne(user: AuthenticatedUser, id: string) {
    let request = this.supabase.admin.from(this.config.table).select('*').eq('id', id);

    if (!this.canReadAll(user) && this.config.ownerColumn) {
      request = request.eq(this.config.ownerColumn, user.id);
    }

    const { data, error } = await request.maybeSingle();
    this.throwIfError(error?.message);

    if (!data) {
      throw new NotFoundException('Resource not found.');
    }

    return data;
  }

  async create(user: AuthenticatedUser, body: unknown) {
    this.assertCanWrite(user, 'create');
    const payload = requireObjectBody(body);
    const insertPayload = {
      ...this.config.defaultInsertValues?.(user),
      ...payload,
    };

    if (this.config.ownerColumn && !isAdminRole(user.role)) {
      insertPayload[this.config.ownerColumn] = user.id;
    }

    const { data, error } = await this.supabase.admin
      .from(this.config.table)
      .insert(insertPayload)
      .select('*')
      .single();

    this.throwIfError(error?.message);
    return data;
  }

  async update(user: AuthenticatedUser, id: string, body: unknown) {
    this.assertCanWrite(user, 'update');
    const payload = requireObjectBody(body);
    let request = this.supabase.admin.from(this.config.table).update(payload).eq('id', id);

    if (!this.canWriteAll(user) && this.config.ownerColumn) {
      request = request.eq(this.config.ownerColumn, user.id);
    }

    const { data, error } = await request.select('*').maybeSingle();
    this.throwIfError(error?.message);

    if (!data) {
      throw new NotFoundException('Resource not found.');
    }

    return data;
  }

  async remove(user: AuthenticatedUser, id: string) {
    this.assertCanWrite(user, 'delete');
    let request = this.supabase.admin.from(this.config.table).delete().eq('id', id);

    if (!this.canWriteAll(user) && this.config.ownerColumn) {
      request = request.eq(this.config.ownerColumn, user.id);
    }

    const { data, error } = await request.select('*').maybeSingle();
    this.throwIfError(error?.message);

    if (!data) {
      throw new NotFoundException('Resource not found.');
    }

    return data;
  }

  private canReadAll(user: AuthenticatedUser) {
    return isAdminRole(user.role) || this.config.sharedRead === true;
  }

  private canWriteAll(user: AuthenticatedUser) {
    return isAdminRole(user.role) || this.config.writeRoles?.includes(user.role) === true;
  }

  private assertCanWrite(user: AuthenticatedUser, action: string) {
    if (this.config.ownerColumn || this.canWriteAll(user)) {
      return;
    }

    throw new ForbiddenException(`You do not have permission to ${action} this resource.`);
  }

  private throwIfError(message?: string) {
    if (message) {
      throw new BadRequestException(message);
    }
  }
}

function parseLimit(value: ResourceQuery['limit']) {
  const rawValue = Array.isArray(value) ? value[0] : value;
  const parsed = Number(rawValue ?? 50);

  if (!Number.isFinite(parsed)) {
    return 50;
  }

  return Math.min(Math.max(Math.trunc(parsed), 1), 100);
}
