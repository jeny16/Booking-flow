'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function HomePage() {
  const [customId, setCustomId] = useState('');
  const router = useRouter();

  const handleExplore = (e: React.FormEvent) => {
    e.preventDefault();
    const id = customId.trim();
    if (id.length > 0) {
      router.push(`/experience/${id}`);
    }
  };

  const handleQuickExplore = () => {
    router.push('/experience/101');
  };

  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.kicker}>Candidate Take-Home Assignment</span>
          <h1 className={styles.heroTitle}>
            Tickete Booking <br />
            <span className={styles.gradientText}>Flow Sandbox</span>
          </h1>
          <p className={styles.heroSubtitle}>
            A clean, reliable booking pipeline built with Next.js App Router, TypeScript, Redux Toolkit, and Axios interceptors.
          </p>
        </div>
      </header>

      {/* Experience ID Input form */}
      <section className={styles.searchSection}>
        <div className={styles.searchCard}>
          <h3 className={styles.searchHeading}>Explore Experience Details</h3>
          <p className={styles.searchText}>
            Enter an experience ID below to fetch active dates, verify slots availability limits, and test traveler booking submissions.
          </p>
          
          <form onSubmit={handleExplore} className={styles.searchForm}>
            <div className={styles.inputWrapper}>
              <label htmlFor="experienceId" className={styles.inputLabel}>
                Experience ID
              </label>
              <input
                id="experienceId"
                type="text"
                pattern="[0-9]*"
                value={customId}
                onChange={(e) => setCustomId(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g. 101"
                className={styles.searchInput}
                required
              />
            </div>
            
            <button type="submit" className={styles.searchBtn}>
              Explore
              <svg className={styles.arrowIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>

          <div className={styles.helperNotes}>
            <span className={styles.helperLabel}>Quick Start:</span>
            <button
              onClick={handleQuickExplore}
              className={styles.helperLink}
              type="button"
            >
              Verify with Eiffel Tower (ID: 101)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
