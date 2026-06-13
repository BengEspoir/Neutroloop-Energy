import { BadRequestException } from '@nestjs/common';

export type JsonRecord = Record<string, unknown>;

export function requireObjectBody(value: unknown): JsonRecord {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new BadRequestException('Request body must be a JSON object.');
  }

  return value as JsonRecord;
}

export function requireStringField(body: JsonRecord, field: string) {
  const value = body[field];

  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new BadRequestException(`${field} is required.`);
  }

  return value.trim();
}

export function optionalStringField(body: JsonRecord, field: string) {
  const value = body[field];

  if (value === undefined || value === null || value === '') {
    return undefined;
  }

  if (typeof value !== 'string') {
    throw new BadRequestException(`${field} must be a string.`);
  }

  return value.trim();
}
