import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { PaxCount } from '@/lib/types';
import { StructuredError } from '@/services/apiClient';
import {
  addBooking,
  setCustomerName,
  setCustomerEmail,
  resetBookingState,
} from '@/store/slices/bookingSlice';

export function useBooking() {
  const dispatch = useAppDispatch();

  // State Selectors
  const customerName = useAppSelector((state) => state.booking.customerName);
  const customerEmail = useAppSelector((state) => state.booking.customerEmail);
  const status = useAppSelector((state) => state.booking.status);
  const booking = useAppSelector((state) => state.booking.booking);
  const error = useAppSelector((state) => state.booking.error);

  // Dispatchers wrapped in useCallback
  const updateName = useCallback(
    (name: string) => {
      dispatch(setCustomerName(name));
    },
    [dispatch]
  );

  const updateEmail = useCallback(
    (email: string) => {
      dispatch(setCustomerEmail(email));
    },
    [dispatch]
  );

  const createBooking = useCallback(
    async (experienceId: number, slotId: string, pax: PaxCount) => {
      try {
        const response = await dispatch(
          addBooking({
            experienceId,
            slotId,
            pax,
            customerName,
            customerEmail,
          })
        ).unwrap();
        return response;
      } catch (err) {
        console.error('Error in createBooking:', err);
        throw err;
      }
    },
    [dispatch, customerName, customerEmail]
  );

  const restartBooking = useCallback(() => {
    dispatch(resetBookingState());
  }, [dispatch]);

  return {
    // Selectors
    customerName,
    customerEmail,
    status,
    booking,
    error,

    // Actions
    updateName,
    updateEmail,
    submitBooking: createBooking,
    restartBooking,
  };
}
