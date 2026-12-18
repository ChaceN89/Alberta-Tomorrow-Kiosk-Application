/**
  File: ExpeditionPeak.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Render a mountain that fills according to expedition checkpoint progress.
  - Show a flag when every checkpoint is complete.

  Usage:
  - Reused by module cards, overviews, journal views, and toast UI; callers control its size.

  Notes:
  - Layered peaks and facets remain readable as the icon scales from cards to journal headers.
 */

// React
import { useId } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { ExpeditionProgress } from '@/save-data/expedition-progress'

type ExpeditionPeakProps = {
  progress: ExpeditionProgress
  className?: string
  tone?: 'default' | 'inverse'
}

type ExpeditionStatusTextProps = {
  progress: ExpeditionProgress
  showProgress?: boolean
}

const PEAK_PATH = 'M2 42 19 14l8 14 6-8 13 22Z'
const PEAK_TOP = 14
const PEAK_BASE = 42

export function ExpeditionPeak({
  progress,
  className = 'size-12',
  tone = 'default',
}: ExpeditionPeakProps) {
  const clipId = useId().replace(/:/g, '')
  const ratio = progress.total === 0 ? 0 : progress.completed / progress.total
  const fillHeight = (PEAK_BASE - PEAK_TOP) * ratio
  const color =
    tone === 'inverse'
      ? 'text-surface'
      : progress.status === 'notStarted'
        ? 'text-muted'
        : 'text-pine'

  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${color} ${className}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect
            x="0"
            y={PEAK_BASE - fillHeight}
            width="48"
            height={fillHeight}
          />
        </clipPath>
      </defs>
      <path d={PEAK_PATH} fill="currentColor" clipPath={`url(#${clipId})`} />
      <path
        d={PEAK_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M5 42h39"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {progress.status === 'complete' && (
        <>
          <path
            d="M19 14V4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M19 4h11l-2.8 4L30 12H19Z"
            className="fill-flag"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  )
}

export function ExpeditionStatusText({
  progress,
  showProgress = true,
}: ExpeditionStatusTextProps) {
  const { t } = useTranslation('journal')

  return (
    <span>
      {t(`status.${progress.status}`)}
      {showProgress &&
        progress.status === 'inProgress' &&
        ` · ${t('progress', {
          completed: progress.completed,
          total: progress.total,
        })}`}
    </span>
  )
}
