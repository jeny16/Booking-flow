import React from 'react';
import { Slot, PaxCount, PaxType } from '@/lib/types';
import styles from './PaxSelector.module.css';

interface PaxSelectorProps {
  selectedSlot: Slot | null;
  paxCounts: PaxCount;
  onChangePax: (category: PaxType, count: number) => void;
}

export default function PaxSelector({
  selectedSlot,
  paxCounts,
  onChangePax,
}: PaxSelectorProps) {
  if (!selectedSlot) {
    return (
      <div className={styles.placeholderCard}>
        <p className={styles.placeholderText}>Please select a date and time slot above to see available ticket options.</p>
      </div>
    );
  }

  const categories: Array<{
    id: PaxType;
    label: string;
    description: string;
  }> = [
    { id: PaxType.Adult, label: 'Adult', description: 'Age 18–99' },
    { id: PaxType.Senior, label: 'Senior', description: 'Age 65+' },
    { id: PaxType.Child, label: 'Child', description: 'Age 4–17' },
  ];

  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>Select Tickets</h3>
      <div className={styles.list}>
        {categories.map((category) => {
          const count = paxCounts[category.id];
          const remainingLimit = selectedSlot.remaining[category.id] ?? 0;
          const isDecrementDisabled = count <= 0;
          const isIncrementDisabled = count >= remainingLimit;

          return (
            <div key={category.id} className={styles.row}>
              <div className={styles.info}>
                <span className={styles.label}>{category.label}</span>
                <span className={styles.description}>{category.description}</span>
                <span className={styles.limitLabel}>
                  {remainingLimit === 0 
                    ? 'Unavailable' 
                    : remainingLimit === 1 
                    ? 'Only 1 left' 
                    : `${remainingLimit} available`}
                </span>
              </div>
              
              <div className={styles.controls}>
                <button
                  type="button"
                  onClick={() => onChangePax(category.id, count - 1)}
                  disabled={isDecrementDisabled}
                  className={styles.controlBtn}
                  aria-label={`Decrease ${category.label} count`}
                >
                  <svg className={styles.controlIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
                
                <span className={styles.count}>{count}</span>
                
                <button
                  type="button"
                  onClick={() => onChangePax(category.id, count + 1)}
                  disabled={isIncrementDisabled}
                  className={styles.controlBtn}
                  aria-label={`Increase ${category.label} count`}
                >
                  <svg className={styles.controlIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
