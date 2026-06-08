import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(_request: NextRequest) {
  // TODO: Add auth/session routing rules when authentication is implemented.
  return NextResponse.next();
}
