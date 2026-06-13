import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { SupabaseService } from '../../database/supabase.service';
import type { AuthenticatedRequest } from './authenticated-user';
import { resolveApiRole } from './authenticated-user';

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private readonly supabase: SupabaseService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.extractBearerToken(request);
    const user = await this.supabase.getUserFromAccessToken(token);

    request.user = {
      appMetadata: user.app_metadata ?? {},
      email: user.email ?? null,
      id: user.id,
      role: resolveApiRole(user.app_metadata?.role),
      userMetadata: user.user_metadata ?? {},
    };

    return true;
  }

  private extractBearerToken(request: AuthenticatedRequest) {
    const header = request.headers.authorization;
    const value = Array.isArray(header) ? header[0] : header;

    if (!value?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing Authorization bearer token.');
    }

    const token = value.slice('Bearer '.length).trim();

    if (!token) {
      throw new UnauthorizedException('Missing Authorization bearer token.');
    }

    return token;
  }
}
