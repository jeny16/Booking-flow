import React, { useState } from 'react';
import styles from './BookingForm.module.css';

interface BookingFormProps {
  name: string;
  setName: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  selectedSlotId: string | null;
  totalPax: number;
  isSubmitting: boolean;
  onSubmit: () => void;
}

export default function BookingForm({
  name,
  setName,
  email,
  setEmail,
  selectedSlotId,
  totalPax,
  isSubmitting,
  onSubmit,
}: BookingFormProps) {
  const [touched, setTouched] = useState({ name: false, email: false });

  // Basic validation rules
  const validateEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const isNameInvalid = name.trim().length === 0;
  const isEmailInvalid = !validateEmail(email);

  const handleBlur = (field: 'name' | 'email') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isNameInvalid || isEmailInvalid || !selectedSlotId || totalPax === 0) {
      setTouched({ name: true, email: true });
      return;
    }
    onSubmit();
  };

  const isButtonDisabled =
    isSubmitting ||
    !selectedSlotId ||
    totalPax === 0 ||
    (touched.name && isNameInvalid) ||
    (touched.email && isEmailInvalid);

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.heading}>Passenger Information</h3>
      
      <div className={styles.inputGroup}>
        <label htmlFor="customerName" className={styles.label}>
          Full Name
        </label>
        <input
          id="customerName"
          type="text"
          value={name}
          disabled={isSubmitting}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => handleBlur('name')}
          placeholder="e.g. Jane Doe"
          className={`${styles.input} ${
            touched.name && isNameInvalid ? styles.inputError : ''
          }`}
          required
        />
        {touched.name && isNameInvalid && (
          <span className={styles.errorText}>Full name is required.</span>
        )}
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="customerEmail" className={styles.label}>
          Email Address
        </label>
        <input
          id="customerEmail"
          type="email"
          value={email}
          disabled={isSubmitting}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur('email')}
          placeholder="e.g. jane@example.com"
          className={`${styles.input} ${
            touched.email && isEmailInvalid ? styles.inputError : ''
          }`}
          required
        />
        {touched.email && isEmailInvalid && (
          <span className={styles.errorText}>
            {email.trim() === '' ? 'Email address is required.' : 'Please enter a valid email address.'}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isButtonDisabled}
        className={styles.submitButton}
      >
        {isSubmitting ? (
          <div className={styles.spinnerContainer}>
            <div className={styles.spinner} />
            <span>Securing Booking...</span>
          </div>
        ) : (
          <span>Complete Booking</span>
        )}
      </button>
      
      {totalPax === 0 && selectedSlotId && (
        <p className={styles.warningText}>Please select at least 1 ticket to book.</p>
      )}
    </form>
  );
}
