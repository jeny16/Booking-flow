import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Slot, PaxCount } from '@/lib/types';
import { experienceService } from '@/services/experienceService';
import { StructuredError } from '@/services/apiClient';

// Async Thunk for loading slots
export const fetchSlots = createAsyncThunk(
  'experience/fetchSlots',
  async (experienceId: string | number, { rejectWithValue }) => {
    try {
      const data = await experienceService.getSlotsClient(experienceId);
      return data;
    } catch (error) {
      return rejectWithValue(error as StructuredError);
    }
  }
);

interface ExperienceState {
  slots: Slot[];
  slotsLoading: boolean;
  slotsError: StructuredError | null;
  selectedSlot: Slot | null;
  paxCounts: PaxCount;
}

const initialState: ExperienceState = {
  slots: [],
  slotsLoading: false,
  slotsError: null,
  selectedSlot: null,
  paxCounts: { Adult: 0, Senior: 0, Child: 0 },
};

const experienceSlice = createSlice({
  name: 'experience',
  initialState,
  reducers: {
    setSelectedSlot(state, action: PayloadAction<Slot | null>) {
      state.selectedSlot = action.payload;
      state.paxCounts = { Adult: 0, Senior: 0, Child: 0 };
    },
    setPaxCount(state, action: PayloadAction<{ category: keyof PaxCount; count: number }>) {
      if (!state.selectedSlot) return;
      const { category, count } = action.payload;
      const limit = state.selectedSlot.remaining[category] ?? 0;
      state.paxCounts[category] = Math.max(0, Math.min(count, limit));
    },
    clearExperienceState(state) {
      state.slots = [];
      state.slotsLoading = false;
      state.slotsError = null;
      state.selectedSlot = null;
      state.paxCounts = { Adult: 0, Senior: 0, Child: 0 };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlots.pending, (state) => {
        state.slotsLoading = true;
        state.slotsError = null;
      })
      .addCase(fetchSlots.fulfilled, (state, action: PayloadAction<Slot[]>) => {
        state.slotsLoading = false;
        state.slots = action.payload;
        state.slotsError = null;
        
        // If we already selected a slot, synchronize it with the fresh API data
        if (state.selectedSlot) {
          const updatedSlot = action.payload.find((s) => s.id === state.selectedSlot?.id);
          if (updatedSlot) {
            state.selectedSlot = updatedSlot;
            state.paxCounts.Adult = Math.min(state.paxCounts.Adult, updatedSlot.remaining.Adult || 0);
            state.paxCounts.Senior = Math.min(state.paxCounts.Senior, updatedSlot.remaining.Senior || 0);
            state.paxCounts.Child = Math.min(state.paxCounts.Child, updatedSlot.remaining.Child || 0);
          } else {
            state.selectedSlot = null;
            state.paxCounts = { Adult: 0, Senior: 0, Child: 0 };
          }
        }
      })
      .addCase(fetchSlots.rejected, (state, action) => {
        state.slotsLoading = false;
        state.slotsError = action.payload as StructuredError;
      });
  },
});

export const {
  setSelectedSlot,
  setPaxCount,
  clearExperienceState,
} = experienceSlice.actions;

export default experienceSlice.reducer;
