import React from 'react';
import { Experience, Slot, PaxCount } from '@/lib/types';
import { parseSafeDate } from '@/lib/utils';
import styles from './BookingSummary.module.css';

interface BookingSummaryProps {
  experience: Experience;
  selectedSlot: Slot | null;
  paxCounts: PaxCount;
}

export default function BookingSummary({
  experience,
  selectedSlot,
  paxCounts,
}: BookingSummaryProps) {
  const totalPax = paxCounts.Adult + paxCounts.Senior + paxCounts.Child;
  const currencySymbol = experience.currency === 'EUR' ? '€' : experience.currency === 'USD' ? '$' : experience.currency;

  if (totalPax === 0 || !selectedSlot) {
    return null;
  }

  // Format date and time of the selected slot
  const slotDate = parseSafeDate(selectedSlot.startTime);
  const formattedDate = slotDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = slotDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const categories = [
    { id: 'Adult', label: 'Adult Ticket', count: paxCounts.Adult },
    { id: 'Senior', label: 'Senior Ticket', count: paxCounts.Senior },
    { id: 'Child', label: 'Child Ticket', count: paxCounts.Child },
  ].filter(cat => cat.count > 0);

  const totalPrice = experience.price * totalPax;

  return (
    <div className={styles.container}>
      <h4 className={styles.heading}>Order Summary</h4>
      
      <div className={styles.slotDetail}>
        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <div>
          <span className={styles.slotDate}>{formattedDate}</span>
          <span className={styles.slotTime}>{formattedTime}</span>
        </div>
      </div>

      <div className={styles.lineItems}>
        {categories.map((cat) => {
          const itemPrice = experience.price * cat.count;
          return (
            <div key={cat.id} className={styles.lineItem}>
              <span className={styles.itemLabel}>
                {cat.count}x {cat.label}
              </span>
              <span className={styles.itemValue}>
                {currencySymbol}
                {itemPrice.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>

      <div className={styles.totalRow}>
        <span className={styles.totalLabel}>Total Price</span>
        <span className={styles.totalValue}>
          {currencySymbol}
          {totalPrice.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
