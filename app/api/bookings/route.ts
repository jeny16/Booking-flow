import { NextResponse } from 'next/server';
import apiServer from '@/services/apiServer';
import { StructuredError } from '@/services/apiClient';
import { API_ROUTES } from '@/utils/apiRoutes';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await apiServer.post(API_ROUTES.BOOKINGS.BASE, body);
    return NextResponse.json(res.data, { status: 201 });
  } catch (error) {
    const structError = error as StructuredError;
    return NextResponse.json(
      { error: 'API Error', message: structError.message || 'Booking submission failed' },
      { status: structError.status || 500 }
    );
  }
}
