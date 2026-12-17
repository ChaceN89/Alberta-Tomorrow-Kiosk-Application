/**
  File: FlightLayerProbe.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Track a stable screen point near the aircraft and show visible terrain layers there.

  Usage:
  - Rendered by PlaneHud while flyover mode is active.

  Notes:
  - The target stays onscreen while freelook changes which terrain point it samples.
 */

// React
import { useEffect, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Map library
import type { Map as MapLibreMap } from 'maplibre-gl'
import { Point } from 'maplibre-gl'

// Application code
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useStudyAreaContext } from '@/mapping/study-areas/StudyAreaContext'
import { getLayerInspectLabel } from './getLayerTitle'
import { getLayerHitsAtCoordinates } from './layerHits'
import { useMapLayersContext } from './MapLayersContext'

type ProbeSection = {
  id: string
  title: string
  names: readonly string[]
}

type FlightLayerProbeProps = {
  map: MapLibreMap | null
}

const PUBLISH_INTERVAL_MS = 100
const EMPTY_HOLD_MS = 500
const SHOW_ALL_THRESHOLD = 5
const COLLAPSED_NAMES_PER_LAYER = 4
const PROBE_X_FRACTION = 0.5
const PROBE_Y_FRACTION = 0.72

export function FlightLayerProbe({ map }: FlightLayerProbeProps) {
  const probeRef = useRef<HTMLDivElement>(null)
  const { layers, isLayerVisible } = useMapLayersContext()
  const { namespace, mapKey } = useStudyAreaContext()
  const { reachCheckpoint } = useExpeditionProgress()
  const { i18n, t } = useTranslation('mapping')
  const [sections, setSections] = useState<ProbeSection[]>([])
  const inspectedLayerIds = useRef(new Set<string>())
  const requestIdRef = useRef(0)
  const lastHitAtRef = useRef(0)

  useEffect(() => {
    if (!map) return

    let frame = 0
    let lastPublishedAt = -Infinity
    const tick = (now: number) => {
      frame = window.requestAnimationFrame(tick)
      const canvas = map.getCanvas()
      const projected = new Point(
        canvas.clientWidth * PROBE_X_FRACTION,
        canvas.clientHeight * PROBE_Y_FRACTION,
      )
      const coordinates = map.unproject(projected)
      probeRef.current?.style.setProperty('--probe-visible', '1')
      probeRef.current?.style.setProperty(
        'transform',
        `translate(${projected.x}px, ${projected.y}px) translate(-50%, -50%)`,
      )

      if (now - lastPublishedAt < PUBLISH_INTERVAL_MS) return
      lastPublishedAt = now

      const requestId = ++requestIdRef.current
      void getLayerHitsAtCoordinates(
        [coordinates.lng, coordinates.lat],
        layers,
        isLayerVisible,
      ).then((hits) => {
        if (requestId !== requestIdRef.current) return
        const nextSections = hits.flatMap((hit) => {
          const layer = layers.find((entry) => entry.id === hit.layerId)
          if (!layer || !isLayerVisible(layer)) return []
          return [
            {
              id: layer.id,
              title: getLayerInspectLabel(i18n, layer, namespace),
              names: hit.names,
            },
          ]
        })
        if (nextSections.length > 0) {
          lastHitAtRef.current = performance.now()
          setSections(nextSections)
        } else if (performance.now() - lastHitAtRef.current >= EMPTY_HOLD_MS) {
          setSections([])
        }

        if (namespace === 'mapping') return
        hits.forEach((hit) => {
          if (inspectedLayerIds.current.has(hit.layerId)) return
          const checkpointId = layers.find((layer) => layer.id === hit.layerId)
            ?.checkpoints?.onInspect
          if (!checkpointId) return
          inspectedLayerIds.current.add(hit.layerId)
          reachCheckpoint(mapKey, checkpointId)
        })
      })
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [i18n, isLayerVisible, layers, map, mapKey, namespace, reachCheckpoint])

  return (
    <>
      <div
        ref={probeRef}
        className="flight-layer-probe"
        aria-label={t('layers.flightProbeLabel')}
      />
      {sections.length > 0 && (
        <section
          className="flight-layer-probe-card"
          aria-label={t('layers.flightProbeDataLabel')}
          aria-live="polite"
        >
          <div className="space-y-2">
            {sections.map((section) => (
              <section key={section.id}>
                <h3 className="text-xs font-semibold tracking-wide text-muted uppercase underline">
                  {section.title}
                </h3>
                {section.names.length > 0 ? (
                  <ul className="mt-1 space-y-0.5">
                    {section.names
                      .slice(
                        0,
                        section.names.length <= SHOW_ALL_THRESHOLD
                          ? section.names.length
                          : COLLAPSED_NAMES_PER_LAYER,
                      )
                      .map((name) => (
                        <li key={name} className="font-bold text-ink">
                          {name}
                        </li>
                      ))}
                    {section.names.length > SHOW_ALL_THRESHOLD && (
                      <li className="text-sm text-muted">
                        {t('layers.moreNames', {
                          count:
                            section.names.length - COLLAPSED_NAMES_PER_LAYER,
                        })}
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="mt-1 text-sm text-muted">
                    {t('layers.noNamedFeatures')}
                  </p>
                )}
              </section>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
