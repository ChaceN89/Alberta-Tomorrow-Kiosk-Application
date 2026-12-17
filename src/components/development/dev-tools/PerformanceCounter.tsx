/*
  File: PerformanceCounter.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Display application-wide frame timing at the position chosen in the dev menu.

  Usage:
  - Conditionally mounted by DisplayTesting in the global developer-tools layer.

  Notes:
  - Only its close button intercepts pointer input; unmounting stops all sampling.
 */

// React
import { useMemo } from 'react'

// Application code
import {
  PERFORMANCE_WINDOW_MS,
  SLOW_FRAME_THRESHOLD_MS,
  usePerformanceMetrics,
} from './usePerformanceMetrics'

const POSITIONS = {
  bottomRight: 'right-4 bottom-4',
  bottomCenter: 'bottom-4 left-1/2 -translate-x-1/2',
  bottomLeft: 'bottom-4 left-4',
  middleLeft: 'top-1/2 left-4 -translate-y-1/2',
  topLeft: 'top-20 left-4 sm:top-4',
  topCenter: 'top-20 left-1/2 -translate-x-1/2 sm:top-4',
  topRight: 'top-4 right-20',
  middleRight: 'top-1/2 right-4 -translate-y-1/2',
} as const

export type PerformancePosition = keyof typeof POSITIONS

type PerformanceCounterProps = {
  position: PerformancePosition
  onClose: () => void
}

export function PerformanceCounter({
  position,
  onClose,
}: PerformanceCounterProps) {
  const metrics = usePerformanceMetrics()
  const formats = useMemo(
    () => ({
      decimal: new Intl.NumberFormat('en', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
      integer: new Intl.NumberFormat('en', { maximumFractionDigits: 0 }),
    }),
    [],
  )

  return (
    <section
      aria-label="Performance"
      aria-live="off"
      data-performance-counter
      data-position={position}
      className={`dev-tools-surface dev-performance-counter pointer-events-none fixed z-(--z-dev-metrics) w-72 rounded-xl border border-line p-2 shadow-lg ${POSITIONS[position]} ${
        position === 'topRight'
          ? 'max-w-[calc(100vw-6rem)]'
          : 'max-w-[calc(100vw-2rem)]'
      }`}
    >
      <header className="mb-1 flex min-w-0 items-center justify-between gap-1">
        <h2 className="min-w-0 text-xs leading-tight font-semibold">
          Performance
          <span aria-hidden="true" className="mx-1 text-muted">
            |
          </span>{' '}
          <span className="font-normal text-muted">
            {`Recent frames · ${formats.integer.format(PERFORMANCE_WINDOW_MS / 1000)} s`}
          </span>
        </h2>
        <button
          type="button"
          className="pointer-events-auto flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-canvas"
          aria-label="Close performance counter"
          title="Close performance counter"
          onClick={onClose}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="size-4"
          >
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
      </header>
      {metrics ? (
        <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-0.5 text-xs leading-4">
          <dt>Frame rate</dt>
          <dd className="text-right font-mono tabular-nums">
            {`${formats.decimal.format(metrics.framesPerSecond)} FPS`}
          </dd>
          <dt>Average frame time</dt>
          <dd className="text-right font-mono tabular-nums">
            {`${formats.decimal.format(metrics.frameTimeMs)} ms`}
          </dd>
          <dt>Worst frame</dt>
          <dd className="text-right font-mono tabular-nums">
            {`${formats.decimal.format(metrics.worstFrameMs)} ms`}
          </dd>
          <dt>
            {`Slow frames (> ${formats.integer.format(SLOW_FRAME_THRESHOLD_MS)} ms)`}
          </dt>
          <dd className="text-right font-mono tabular-nums">
            {formats.integer.format(metrics.slowFrames)}
          </dd>
          <dt>Long tasks</dt>
          <dd className="text-right font-mono tabular-nums">
            {metrics.longTasks} ·{' '}
            {formats.decimal.format(metrics.worstLongTaskMs)} ms max
          </dd>
          <dt>Map mode</dt>
          <dd className="text-right font-mono tabular-nums">
            {metrics.mapMode}
          </dd>
          <dt>Map render rate</dt>
          <dd className="text-right font-mono tabular-nums">
            {metrics.mapRenderRate === null
              ? 'N/A'
              : `${formats.decimal.format(metrics.mapRenderRate)} FPS`}
          </dd>
          <dt>Map canvas</dt>
          <dd className="text-right font-mono tabular-nums">
            {metrics.mapCanvas}
          </dd>
          {metrics.heapUsedMb !== null && metrics.heapTotalMb !== null && (
            <>
              <dt>JS heap</dt>
              <dd className="text-right font-mono tabular-nums">
                {formats.integer.format(metrics.heapUsedMb)} /{' '}
                {formats.integer.format(metrics.heapTotalMb)} MB
              </dd>
            </>
          )}
        </dl>
      ) : (
        <p className="text-xs text-muted">Measuring…</p>
      )}
    </section>
  )
}
