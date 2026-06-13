import { Body, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthenticatedUser } from '../auth/authenticated-user';
import type { ResourceQuery, SupabaseResourceService } from './supabase-resource.service';

export abstract class ResourceController<TService extends SupabaseResourceService> {
  protected constructor(private readonly resourceService: TService) {}

  @Get()
  list(@CurrentUser() user: AuthenticatedUser, @Query() query: ResourceQuery) {
    return this.resourceService.list(user, query);
  }

  @Get(':id')
  findOne(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.resourceService.findOne(user, id);
  }

  @Post()
  create(@CurrentUser() user: AuthenticatedUser, @Body() body: unknown) {
    return this.resourceService.create(user, body);
  }

  @Patch(':id')
  update(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string, @Body() body: unknown) {
    return this.resourceService.update(user, id, body);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.resourceService.remove(user, id);
  }
}
