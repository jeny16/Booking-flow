import React from 'react';
import { Slot } from '@/lib/types';
import { parseSafeDate } from '@/lib/utils';
import styles from './SlotPicker.module.css';

interface SlotPickerProps {
  slots: Slot[];
  selectedSlotId: string | null;
  onSelectSlot: (slot: Slot) => void;
}

export default function SlotPicker({
  slots,
  selectedSlotId,
  onSelectSlot,
}: SlotPickerProps) {
  if (slots.length === 0) {
    return (
      <div className={styles.emptyState}>
        <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className={styles.emptyText}>No available time slots for this experience.</p>
      </div>
    );
  }

  // Helper to check if a slot is sold out (sum of remaining counts is 0)
  const isSlotSoldOut = (slot: Slot) => {
    const { Adult, Senior, Child } = slot.remaining;
    return (Adult || 0) + (Senior || 0) + (Child || 0) === 0;
  };

  // Group slots by Date (YYYY-MM-DD)
  const groupedSlots = slots.reduce((acc, slot) => {
    const dateObj = parseSafeDate(slot.startTime);
    const dateKey = dateObj.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push({
      ...slot,
      parsedDate: dateObj,
    });
    return acc;
  }, {} as Record<string, Array<Slot & { parsedDate: Date }>>);

  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>Select Date & Time</h3>
      <div className={styles.dateGroups}>
        {Object.entries(groupedSlots).map(([dateLabel, slotGroup]) => (
          <div key={dateLabel} className={styles.dateGroup}>
            <div className={styles.dateLabel}>{dateLabel}</div>
            <div className={styles.slotsGrid}>
              {slotGroup.map((slot) => {
                const isSelected = slot.id === selectedSlotId;
                const isSoldOut = isSlotSoldOut(slot);
                const timeLabel = slot.parsedDate.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true,
                });

                // Calculate total remaining seats to show dynamic warning if low
                const totalRemaining = slot.remaining.Adult + slot.remaining.Senior + slot.remaining.Child;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isSoldOut}
                    onClick={() => onSelectSlot(slot)}
                    className={`${styles.slotButton} ${isSelected ? styles.selected : ''} ${
                      isSoldOut ? styles.soldOut : ''
                    }`}
                  >
                    <span className={styles.timeLabel}>{timeLabel}</span>
                    {isSoldOut ? (
                      <span className={styles.soldOutBadge}>Sold Out</span>
                    ) : (
                      <span className={styles.availabilityLabel}>
                        {totalRemaining <= 5 ? `${totalRemaining} left` : 'Available'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
