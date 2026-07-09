import React from 'react';
import { Booking, Experience, Slot } from '@/lib/types';
import { parseSafeDate } from '@/lib/utils';
import styles from './BookingResult.module.css';

interface BookingResultProps {
  booking: Booking;
  experience: Experience;
  selectedSlot: Slot | null;
  onRestart: () => void;
}

export default function BookingResult({
  booking,
  experience,
  selectedSlot,
  onRestart,
}: BookingResultProps) {
  // Format Date & Time
  const slotDate = selectedSlot ? parseSafeDate(selectedSlot.startTime) : parseSafeDate(booking.createdAt);
  const formattedDate = slotDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const formattedTime = slotDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const currencySymbol = experience.currency === 'EUR' ? '€' : experience.currency === 'USD' ? '$' : experience.currency;

  const totalPax = booking.pax.Adult + booking.pax.Senior + booking.pax.Child;
  const totalPrice = experience.price * totalPax;

  // Generate and download an ICS calendar file
  const handleAddToCalendar = () => {
    try {
      const dtStart = slotDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      
      // Default duration to 2 hours if not specified
      const durationHours = parseInt(experience.duration || '2') || 2;
      const endOffset = durationHours * 60 * 60 * 1000;
      const dtEnd = new Date(slotDate.getTime() + endOffset).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      
      const dtStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

      const paxSummary = Object.entries(booking.pax)
        .filter(([_, count]) => count > 0)
        .map(([type, count]) => `${count}x ${type}`)
        .join(', ');

      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Tickete//Booking Flow//EN',
        'BEGIN:VEVENT',
        `UID:${booking.id}`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        `SUMMARY:${experience.title}`,
        `DESCRIPTION:Booking ID: ${booking.id}\\nName: ${booking.customerName}\\nTickets: ${paxSummary}\\nMeeting Point: ${experience.meetingPoint || 'Refer to ticket'}`,
        `LOCATION:${experience.meetingPoint || 'Refer to ticket'}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `booking-${booking.id}.ics`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Failed to generate calendar invite', e);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.successIconWrapper}>
          <div className={styles.successIconBg}>
            <svg className={styles.successIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>

        <h2 className={styles.title}>Booking Confirmed!</h2>
        <p className={styles.subtitle}>Your tickets have been secured and sent to your email.</p>

        <div className={styles.bookingIdContainer}>
          <span className={styles.bookingIdLabel}>Confirmation Code</span>
          <span className={styles.bookingIdValue}>{booking.id}</span>
        </div>

        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Experience</span>
            <span className={styles.detailValue}>{experience.title}</span>
          </div>

          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Date & Time</span>
            <span className={styles.detailValue}>{formattedDate} at {formattedTime}</span>
          </div>

          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Lead Traveler</span>
            <span className={styles.detailValue}>{booking.customerName} ({booking.customerEmail})</span>
          </div>

          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Tickets Booked</span>
            <span className={styles.detailValue}>
              {Object.entries(booking.pax)
                .filter(([_, count]) => count > 0)
                .map(([type, count]) => `${count}x ${type}`)
                .join(', ')}
            </span>
          </div>

          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Amount Paid</span>
            <span className={styles.priceValue}>
              {currencySymbol}{totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        {experience.importantInfo && experience.importantInfo.length > 0 && (
          <div className={styles.infoBox}>
            <h4 className={styles.infoTitle}>Important Information</h4>
            <ul className={styles.infoList}>
              {experience.importantInfo.map((info, idx) => (
                <li key={idx}>{info}</li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.actions}>
          <button onClick={handleAddToCalendar} className={styles.calendarBtn}>
            <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Add to Calendar
          </button>
          
          <button onClick={onRestart} className={styles.restartBtn}>
            Book Another Experience
          </button>
        </div>
      </div>
    </div>
  );
}
