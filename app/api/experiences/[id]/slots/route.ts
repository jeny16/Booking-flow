import { NextResponse } from 'next/server';
import apiServer from '@/services/apiServer';
import { StructuredError } from '@/services/apiClient';
import { API_ROUTES } from '@/utils/apiRoutes';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await apiServer.get(API_ROUTES.EXPERIENCES.GET_SLOTS(id));
    return NextResponse.json(res.data);
  } catch (error) {
    const structError = error as StructuredError;
    return NextResponse.json(
      { error: 'API Error', message: structError.message || 'Failed to fetch slots' },
      { status: structError.status || 500 }
    );
  }
}
