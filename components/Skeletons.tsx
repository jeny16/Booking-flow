import React from 'react';
import styles from './Skeletons.module.css';

export function DetailSkeleton() {
  return (
    <div className={styles.container}>
      <div className={`${styles.skeleton} ${styles.hero}`} />
      <div className={styles.contentGrid}>
        <div className={styles.mainContent}>
          <div className={`${styles.skeleton} ${styles.title}`} />
          <div className={`${styles.skeleton} ${styles.meta}`} />
          <div className={`${styles.skeleton} ${styles.paragraph}`} />
          <div className={`${styles.skeleton} ${styles.paragraph}`} />
          <div className={styles.section}>
            <div className={`${styles.skeleton} ${styles.sectionTitle}`} />
            <div className={styles.list}>
              <div className={`${styles.skeleton} ${styles.listItem}`} />
              <div className={`${styles.skeleton} ${styles.listItem}`} />
              <div className={`${styles.skeleton} ${styles.listItem}`} />
            </div>
          </div>
        </div>
        <div className={styles.sidebar}>
          <div className={`${styles.skeleton} ${styles.bookingCard}`} />
        </div>
      </div>
    </div>
  );
}

export function SlotsSkeleton() {
  return (
    <div className={styles.slotsContainer}>
      <div className={`${styles.skeleton} ${styles.slotsHeader}`} />
      <div className={styles.grid}>
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className={`${styles.skeleton} ${styles.slotCard}`} />
        ))}
      </div>
    </div>
  );
}
