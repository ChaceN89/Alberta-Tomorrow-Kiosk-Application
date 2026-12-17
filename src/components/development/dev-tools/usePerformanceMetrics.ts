/*
  File: usePerformanceMetrics.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Sample application-wide animation frame timing over a rolling window.

  Usage:
  - Mounted by PerformanceCounter only while the developer counter is enabled.

  Notes:
  - Samples every animation frame, publishes ten times per second, and resets across hidden-tab periods.
  - Measures browser callback cadence, not GPU-presented or map-rendered frames.
 */

// React
import { useEffect, useState } from 'react'

export const PERFORMANCE_WINDOW_MS = 1000
export const SLOW_FRAME_THRESHOLD_MS = 50
const PUBLISH_INTERVAL_MS = 100
const MAP_RENDER_EVENT = 'alberta:map-render'

type PerformanceWithMemory = Performance & {
  memory?: {
    usedJSHeapSize: number
    totalJSHeapSize: number
  }
}

type FrameSample = {
  timestamp: number
  durationMs: number
}

type PerformanceMetrics = {
  framesPerSecond: number
  frameTimeMs: number
  worstFrameMs: number
  slowFrames: number
  mapRenderRate: number | null
  longTasks: number
  worstLongTaskMs: number
  heapUsedMb: number | null
  heapTotalMb: number | null
  mapCanvas: string
  mapMode: string
}

export function usePerformanceMetrics() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)

  useEffect(() => {
    let frameId = 0
    let previousTimestamp: number | null = null
    let lastPublishedAt: number | null = null
    let samples: FrameSample[] = []
    let mapRenderTimestamps: number[] = []
    let longTaskSamples: FrameSample[] = []

    const recordMapRender = () => {
      mapRenderTimestamps.push(performance.now())
    }

    const reset = () => {
      previousTimestamp = null
      lastPublishedAt = null
      samples = []
      mapRenderTimestamps = []
      longTaskSamples = []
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
        mapRenderTimestamps = mapRenderTimestamps.filter(
          (renderedAt) => renderedAt > cutoff,
        )
        longTaskSamples = longTaskSamples.filter(
          (sample) => sample.timestamp > cutoff,
        )
        if (samples.length > 0) {
          let totalMs = 0
          let worstFrameMs = 0
          let slowFrames = 0
          for (const sample of samples) {
            totalMs += sample.durationMs
            worstFrameMs = Math.max(worstFrameMs, sample.durationMs)
            if (sample.durationMs > SLOW_FRAME_THRESHOLD_MS) slowFrames += 1
          }
          const canvas =
            document.querySelector<HTMLCanvasElement>('.maplibregl-canvas')
          const mapHost = document.querySelector<HTMLElement>(
            '[data-performance-map]',
          )
          const memory = (performance as PerformanceWithMemory).memory
          setMetrics({
            framesPerSecond: (samples.length * 1000) / totalMs,
            frameTimeMs: totalMs / samples.length,
            worstFrameMs,
            slowFrames,
            mapRenderRate:
              mapRenderTimestamps.length > 0
                ? mapRenderTimestamps.length
                : mapHost
                  ? 0
                  : null,
            longTasks: longTaskSamples.length,
            worstLongTaskMs: longTaskSamples.reduce(
              (worst, sample) => Math.max(worst, sample.durationMs),
              0,
            ),
            heapUsedMb: memory ? memory.usedJSHeapSize / 1024 / 1024 : null,
            heapTotalMb: memory ? memory.totalJSHeapSize / 1024 / 1024 : null,
            mapCanvas: canvas
              ? `${canvas.width} × ${canvas.height}`
              : 'Not active',
            mapMode:
              mapHost?.dataset.performanceMapMode ??
              (mapHost ? 'Map' : 'Not active'),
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
    window.addEventListener(MAP_RENDER_EVENT, recordMapRender)
    const longTaskObserver = PerformanceObserver.supportedEntryTypes.includes(
      'longtask',
    )
      ? new PerformanceObserver((list) => {
          const now = performance.now()
          for (const entry of list.getEntries()) {
            longTaskSamples.push({
              timestamp: now,
              durationMs: entry.duration,
            })
          }
        })
      : null
    longTaskObserver?.observe({ type: 'longtask', buffered: false })
    if (!document.hidden) {
      frameId = window.requestAnimationFrame(sampleFrame)
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener(MAP_RENDER_EVENT, recordMapRender)
      longTaskObserver?.disconnect()
    }
  }, [])

  return metrics
}
