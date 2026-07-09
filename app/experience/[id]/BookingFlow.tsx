'use client';

import React, { useEffect } from 'react';
import { Experience, Slot, PaxCount } from '@/lib/types';
import { useExperience } from '@/hooks/useExperience';
import { useBooking } from '@/hooks/useBooking';
import SlotPicker from '@/components/SlotPicker';
import PaxSelector from '@/components/PaxSelector';
import BookingSummary from '@/components/BookingSummary';
import BookingForm from '@/components/BookingForm';
import BookingResult from '@/components/BookingResult';
import ErrorState from '@/components/ErrorState';
import { SlotsSkeleton } from '@/components/Skeletons';
import styles from './BookingFlow.module.css';

interface BookingFlowProps {
  experience: Experience;
}

export default function BookingFlow({ experience }: BookingFlowProps) {
  const {
    slots,
    slotsLoading,
    slotsError,
    selectedSlot,
    paxCounts,
    fetchSlots,
    selectSlot,
    changePaxCount,
    clearState: clearExperience,
  } = useExperience();

  const {
    customerName,
    customerEmail,
    status: bookingStatus,
    booking: confirmedBooking,
    error: bookingError,
    updateName,
    updateEmail,
    submitBooking,
    restartBooking,
  } = useBooking();

  // Load slots on mount
  useEffect(() => {
    fetchSlots(experience.id);
  }, [experience.id, fetchSlots]);

  // Handle slot selection
  const handleSelectSlot = (slot: Slot) => {
    selectSlot(slot);
  };

  // Handle passenger additions
  const handleChangePax = (category: keyof PaxCount, count: number) => {
    changePaxCount(category, count);
  };

  // Submit Booking transaction
  const handleSubmitBooking = async () => {
    if (!selectedSlot) return;
    const totalTickets = paxCounts.Adult + paxCounts.Senior + paxCounts.Child;
    if (totalTickets === 0) return;

    try {
      await submitBooking(experience.id, selectedSlot.id, paxCounts);
    } catch (err) {
      const structError = err as { status?: number };
      if (structError?.status === 409) {
        // Stale slot data: availability changed.
        // We must re-fetch slot information immediately to update limits.
        fetchSlots(experience.id);
      }
    }
  };

  const handleRestart = () => {
    clearExperience();
    restartBooking();
    fetchSlots(experience.id);
  };

  // Render Success receipt
  if (bookingStatus === 'success' && confirmedBooking) {
    return (
      <BookingResult
        booking={confirmedBooking}
        experience={experience}
        selectedSlot={selectedSlot}
        onRestart={handleRestart}
      />
    );
  }

  // Sold out experience case
  const isSoldOut = experience.soldOut || (!slotsLoading && slots.length === 0);

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {/* Left Column: Flow Controls */}
        <div className={styles.mainFlow}>
          {isSoldOut ? (
            <div className={styles.soldOutAlert}>
              <div className={styles.soldOutHeader}>
                <svg className={styles.soldOutIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <h3 className={styles.soldOutTitle}>Experience Sold Out</h3>
              </div>
              <p className={styles.soldOutText}>
                We are sorry! This experience is currently fully booked and has no active time slots left.
                Please check back later or check another experience.
              </p>
            </div>
          ) : slotsLoading ? (
            <SlotsSkeleton />
          ) : slotsError ? (
            <ErrorState
              title="Failed to Load Times"
              message={slotsError.message}
              kind={slotsError.kind}
              onRetry={() => fetchSlots(experience.id)}
            />
          ) : (
            <>
              {/* Date & Time selection */}
              <SlotPicker
                slots={slots}
                selectedSlotId={selectedSlot?.id || null}
                onSelectSlot={handleSelectSlot}
              />

              {/* Pax Category count */}
              <PaxSelector
                selectedSlot={selectedSlot}
                paxCounts={paxCounts}
                onChangePax={handleChangePax}
              />

              {/* Contact/Lead customer info Form */}
              <BookingForm
                name={customerName}
                setName={updateName}
                email={customerEmail}
                setEmail={updateEmail}
                selectedSlotId={selectedSlot?.id || null}
                totalPax={paxCounts.Adult + paxCounts.Senior + paxCounts.Child}
                isSubmitting={bookingStatus === 'submitting'}
                onSubmit={handleSubmitBooking}
              />
            </>
          )}

          {/* Submission Failure alert */}
          {bookingStatus === 'error' && bookingError && (
            <div className={styles.errorContainer}>
              <ErrorState
                title="Booking Submission Failed"
                message={bookingError.message}
                kind={bookingError.kind}
                onRetry={bookingError.kind === 'retryable' ? handleSubmitBooking : undefined}
                onGoBack={handleRestart}
              />
            </div>
          )}
        </div>

        {/* Right Column: Sticky invoice receipt details */}
        <div className={styles.sidebar}>
          <div className={styles.stickyCard}>
            <div className={styles.priceIntro}>
              <span className={styles.fromLabel}>From</span>
              <div className={styles.priceBox}>
                <span className={styles.currency}>
                  {experience.currency === 'EUR' ? '€' : experience.currency === 'USD' ? '$' : experience.currency}
                </span>
                <span className={styles.price}>{experience.price}</span>
                <span className={styles.perPerson}>/ traveler</span>
              </div>
            </div>

            {selectedSlot && (
              <BookingSummary
                experience={experience}
                selectedSlot={selectedSlot}
                paxCounts={paxCounts}
              />
            )}

            <div className={styles.policies}>
              {experience.cancellationPolicy && (
                <div className={styles.policyItem}>
                  <svg className={styles.policyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{experience.cancellationPolicy}</span>
                </div>
              )}
              <div className={styles.policyItem}>
                <svg className={styles.policyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Instant Confirmation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
