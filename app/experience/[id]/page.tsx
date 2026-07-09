import React from 'react';
import Link from 'next/link';
import { experienceService } from '@/services/experienceService';
import { StructuredError } from '@/services/apiClient';
import BookingFlow from './BookingFlow';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { id } = await params;
  
  let experience;
  let errorState: { message: string; status: number } | null = null;

  try {
    experience = await experienceService.getExperienceServer(id);
  } catch (err) {
    const structError = err as StructuredError;
    errorState = {
      message: structError.message || 'Something went wrong',
      status: structError.status || 500,
    };
  }

  // Handle errors (such as 404 not found)
  if (errorState || !experience) {
    const is404 = errorState?.status === 404;
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorCard}>
          <div className={styles.errorIconBg}>
            <svg className={styles.errorIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className={styles.errorTitle}>
            {is404 ? 'Experience Not Found' : 'Unable to Load Experience'}
          </h2>
          <p className={styles.errorText}>
            {is404
              ? `We couldn't find an experience with ID "${id}". Please verify the URL or try another ID.`
              : errorState?.message || 'A server-side error occurred while loading this experience.'}
          </p>
          <div className={styles.errorActions}>
            <Link href="/" className={styles.homeBtn}>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Active images and media
  const gallery = experience.media && experience.media.length > 0
    ? experience.media
    : [{ type: 'image' as const, url: experience.image, caption: experience.title }];

  return (
    <div className={styles.container}>
      {/* Detail Page Hero Banner */}
      <header className={styles.header}>
        <div className={styles.titleArea}>
          <h1 className={styles.title}>{experience.title}</h1>
          <div className={styles.metaRow}>
            {experience.rating && (
              <div className={styles.rating}>
                <svg className={styles.starIcon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <span className={styles.ratingVal}>{experience.rating}</span>
                {experience.reviewCount && (
                  <span className={styles.reviewCount}>({experience.reviewCount} reviews)</span>
                )}
              </div>
            )}
            
            {experience.duration && (
              <div className={styles.metaItem}>
                <svg className={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{experience.duration}</span>
              </div>
            )}

            {experience.languages && experience.languages.length > 0 && (
              <div className={styles.metaItem}>
                <svg className={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5c-1.043 2.503-2.585 4.753-4.548 6.57m0 0C6.398 13.064 4.19 14.28 1.8 15" />
                </svg>
                <span>{experience.languages.join(', ')}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Image Grid Gallery */}
      <section className={styles.gallerySection}>
        <div className={styles.imageGrid}>
          {gallery.slice(0, 3).map((item, idx) => (
            <div
              key={idx}
              className={`${styles.imageWrapper} ${idx === 0 ? styles.imageLarge : styles.imageThumb}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt={item.caption || experience.title}
                className={styles.galleryImage}
              />
              {item.type === 'video' && (
                <div className={styles.videoPlayOverlay}>
                  <svg className={styles.playIcon} viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Two Column Layout: Description & highlights left, booking selector right */}
      <div className={styles.layoutGrid}>
        <div className={styles.detailsContent}>
          <div className={styles.card}>
            <h2 className={styles.sectionTitle}>Overview</h2>
            <p className={styles.description}>
              {experience.description || 'No description available for this experience.'}
            </p>
          </div>

          {experience.highlights && experience.highlights.length > 0 && (
            <div className={styles.card}>
              <h2 className={styles.sectionTitle}>Highlights</h2>
              <ul className={styles.highlightsList}>
                {experience.highlights.map((highlight, idx) => (
                  <li key={idx} className={styles.highlightItem}>
                    <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.card}>
            <h2 className={styles.sectionTitle}>What&apos;s Included & Excluded</h2>
            <div className={styles.incExcGrid}>
              <div>
                <h4 className={styles.subHeadingIncluded}>Included</h4>
                <ul className={styles.incList}>
                  {(experience.included || []).map((item, idx) => (
                    <li key={idx}>
                      <svg className={styles.incIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                  {(experience.included || []).length === 0 && <li>Not specified</li>}
                </ul>
              </div>
              
              <div>
                <h4 className={styles.subHeadingExcluded}>Excluded</h4>
                <ul className={styles.excList}>
                  {(experience.excluded || []).map((item, idx) => (
                    <li key={idx}>
                      <svg className={styles.excIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                  {(experience.excluded || []).length === 0 && <li>Not specified</li>}
                </ul>
              </div>
            </div>
          </div>

          {experience.meetingPoint && (
            <div className={styles.card}>
              <h2 className={styles.sectionTitle}>Meeting Point</h2>
              <div className={styles.meetingPointContainer}>
                <svg className={styles.mapIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div className={styles.meetingDetail}>
                  <p className={styles.meetingText}>{experience.meetingPoint}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Booking Flow container */}
        <aside className={styles.bookingContainer}>
          <BookingFlow experience={experience} />
        </aside>
      </div>
    </div>
  );
}
