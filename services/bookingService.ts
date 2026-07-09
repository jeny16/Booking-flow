import apiClient from '@/services/apiClient';
import { Booking, PaxCount } from '@/lib/types';
import { API_ROUTES } from '@/utils/apiRoutes';

export interface CreateBookingPayload {
  experienceId: number;
  slotId: string;
  pax: PaxCount;
  customerName: string;
  customerEmail: string;
}

export const bookingService = {
  /**
   * Submit booking request (Client-side proxy)
   */
  async createBookingClient(payload: CreateBookingPayload): Promise<Booking> {
    const response = await apiClient.post<{ booking: Booking }>(
      API_ROUTES.CLIENT.CREATE_BOOKING,
      payload
    );
    return response.data.booking;
  },
};
