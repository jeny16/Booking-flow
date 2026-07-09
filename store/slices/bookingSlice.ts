import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Booking } from '@/lib/types';
import { bookingService, CreateBookingPayload } from '@/services/bookingService';
import { StructuredError } from '@/services/apiClient';

// Async Thunk for submitting bookings
export const addBooking = createAsyncThunk(
  'booking/addBooking',
  async (payload: CreateBookingPayload, { rejectWithValue }) => {
    try {
      const data = await bookingService.createBookingClient(payload);
      return data;
    } catch (error) {
      return rejectWithValue(error as StructuredError);
    }
  }
);

interface BookingSliceState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  booking: Booking | null;
  error: StructuredError | null;
  customerName: string;
  customerEmail: string;
}

const initialState: BookingSliceState = {
  status: 'idle',
  booking: null,
  error: null,
  customerName: '',
  customerEmail: '',
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setCustomerName(state, action: PayloadAction<string>) {
      state.customerName = action.payload;
    },
    setCustomerEmail(state, action: PayloadAction<string>) {
      state.customerEmail = action.payload;
    },
    resetBookingState(state) {
      state.status = 'idle';
      state.booking = null;
      state.error = null;
      state.customerName = '';
      state.customerEmail = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addBooking.pending, (state) => {
        state.status = 'submitting';
        state.error = null;
      })
      .addCase(addBooking.fulfilled, (state, action: PayloadAction<Booking>) => {
        state.status = 'success';
        state.booking = action.payload;
        state.error = null;
      })
      .addCase(addBooking.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload as StructuredError;
      });
  },
});

export const {
  setCustomerName,
  setCustomerEmail,
  resetBookingState,
} = bookingSlice.actions;

export default bookingSlice.reducer;
