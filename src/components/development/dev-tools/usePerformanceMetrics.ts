/*
  File: usePerformanceMetrics.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Sample application-wide animation frame timing over a rolling window.

  Usage:
  - Mounted by PerformanceCounter only while the developer counter is enabled.

  Notes:
  - Publishes at most four times per second and resets across hidden-tab periods.
  - Measures browser callback cadence, not GPU-presented or map-rendered frames.
 */

// React
import { useEffect, useState } from 'react'

export const PERFORMANCE_WINDOW_MS = 1000
export const SLOW_FRAME_THRESHOLD_MS = 50
const PUBLISH_INTERVAL_MS = 250

type FrameSample = {
  timestamp: number
  durationMs: number
}

type PerformanceMetrics = {
  framesPerSecond: number
  frameTimeMs: number
  worstFrameMs: number
  slowFrames: number
}

export function usePerformanceMetrics() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)

  useEffect(() => {
    let frameId = 0
    let previousTimestamp: number | null = null
    let lastPublishedAt: number | null = null
    let samples: FrameSample[] = []

    const reset = () => {
      previousTimestamp = null
      lastPublishedAt = null
      samples = []
      setMetrics(null)
    }

    const sampleFrame = (timestamp: number) => {
      if (document.hidden) return

      // Rounded browser timestamps can repeat; they cannot describe a frame interval.
      if (previousTimestamp !== null && timestamp > previousTimestamp) {
        samples.push({
          timestamp,
          durationMs: timestamp - previousTimestamp,
        })
      }
      previousTimestamp = timestamp
      lastPublishedAt ??= timestamp

      if (timestamp - lastPublishedAt >= PUBLISH_INTERVAL_MS) {
        const cutoff = timestamp - PERFORMANCE_WINDOW_MS
        samples = samples.filter((sample) => sample.timestamp > cutoff)
        if (samples.length > 0) {
          let totalMs = 0
          let worstFrameMs = 0
          let slowFrames = 0
          for (const sample of samples) {
            totalMs += sample.durationMs
            worstFrameMs = Math.max(worstFrameMs, sample.durationMs)
            if (sample.durationMs > SLOW_FRAME_THRESHOLD_MS) slowFrames += 1
          }
          setMetrics({
            framesPerSecond: (samples.length * 1000) / totalMs,
            frameTimeMs: totalMs / samples.length,
            worstFrameMs,
            slowFrames,
          })
        }
        lastPublishedAt = timestamp
      }
      frameId = window.requestAnimationFrame(sampleFrame)
    }

    const handleVisibilityChange = () => {
      window.cancelAnimationFrame(frameId)
      reset()
      if (!document.hidden) {
        frameId = window.requestAnimationFrame(sampleFrame)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    if (!document.hidden) {
      frameId = window.requestAnimationFrame(sampleFrame)
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return metrics
}
