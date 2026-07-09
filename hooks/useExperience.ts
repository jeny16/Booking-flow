import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { Slot, PaxCount } from '@/lib/types';
import { StructuredError } from '@/services/apiClient';
import {
  fetchSlots,
  setSelectedSlot,
  setPaxCount,
  clearExperienceState,
} from '@/store/slices/experienceSlice';

export function useExperience() {
  const dispatch = useAppDispatch();

  // State Selectors
  const slots = useAppSelector((state) => state.experience.slots);
  const slotsLoading = useAppSelector((state) => state.experience.slotsLoading);
  const slotsError = useAppSelector((state) => state.experience.slotsError);
  const selectedSlot = useAppSelector((state) => state.experience.selectedSlot);
  const paxCounts = useAppSelector((state) => state.experience.paxCounts);

  // Dispatchers wrapped in useCallback
  const fetchSlotsList = useCallback(
    async (experienceId: string | number) => {
      try {
        const response = await dispatch(fetchSlots(experienceId)).unwrap();
        return response;
      } catch (error) {
        console.error('Error in fetchSlotsList:', error);
        throw error;
      }
    },
    [dispatch]
  );

  const selectSlot = useCallback(
    (slot: Slot) => {
      dispatch(setSelectedSlot(slot));
    },
    [dispatch]
  );

  const changePaxCount = useCallback(
    (category: keyof PaxCount, count: number) => {
      dispatch(setPaxCount({ category, count }));
    },
    [dispatch]
  );

  const clearState = useCallback(() => {
    dispatch(clearExperienceState());
  }, [dispatch]);

  return {
    // Selectors
    slots,
    slotsLoading,
    slotsError,
    selectedSlot,
    paxCounts,
    
    // Actions
    fetchSlots: fetchSlotsList,
    selectSlot,
    changePaxCount,
    clearState,
  };
}
