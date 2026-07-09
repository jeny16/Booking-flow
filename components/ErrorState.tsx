import React from 'react';
import styles from './ErrorState.module.css';

interface ErrorStateProps {
  title?: string;
  message: string;
  kind: 'retryable' | 'terminal';
  onRetry?: () => void;
  onGoBack?: () => void;
}

export default function ErrorState({
  title,
  message,
  kind,
  onRetry,
  onGoBack,
}: ErrorStateProps) {
  // Determine standard title if not provided
  const displayTitle = title || (kind === 'retryable' ? 'Something went wrong' : 'Booking Error');

  return (
    <div className={`${styles.card} ${kind === 'retryable' ? styles.retryable : styles.terminal}`}>
      <div className={styles.iconContainer}>
        {kind === 'retryable' ? (
          // Warning/Refresh Icon
          <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        ) : (
          // Error/Cross Icon
          <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
      </div>

      <h3 className={styles.title}>{displayTitle}</h3>
      <p className={styles.message}>{message}</p>

      <div className={styles.actions}>
        {kind === 'retryable' && onRetry && (
          <button onClick={onRetry} className={styles.retryBtn}>
            Try Again
          </button>
        )}
        
        {onGoBack && (
          <button onClick={onGoBack} className={styles.backBtn}>
            Go Back
          </button>
        )}
      </div>
    </div>
  );
}
