/**
  File: MapErrorPanel.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show recoverable map-loading errors through a red rail alert.

  Usage:
  - Rendered in ExploreMapNavBar whenever AlbertaMap reports a non-fatal map error.

  Notes:
  - The map remains usable; opening this panel explains the warning and offers a view retry.
 */

// React
import { useEffect, useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { Tooltip } from '@/components/shared/Tooltip'
import { useMapControls } from './MapControlsContext'
import { RailPanel } from './RailPanel'
import { useDismissiblePanel } from './useDismissiblePanel'
import { closeMapErrorPreview } from '../mapErrorPreview'

export function MapErrorPanel() {
  const { t } = useTranslation('mapping')
  const {
    hasMapError,
    isMapErrorPreview,
    isMapReady,
    isStyleLoading,
    isResettingMap,
    onResetMapView,
  } = useMapControls()
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useDismissiblePanel(isOpen, setIsOpen, rootRef, triggerRef)

  const hadMapErrorRef = useRef(false)
  useEffect(() => {
    if (!hasMapError || hadMapErrorRef.current) return

    hadMapErrorRef.current = true
    const frame = window.requestAnimationFrame(() => setIsOpen(true))
    return () => window.cancelAnimationFrame(frame)
  }, [hasMapError])

  useEffect(() => {
    if (hasMapError) return
    hadMapErrorRef.current = false
  }, [hasMapError])

  if (!hasMapError) return null

  return (
    <div ref={rootRef} className="relative">
      <Tooltip text={t('mapErrors.title')} placement="right">
        <button
          ref={triggerRef}
          type="button"
          className="flex size-12 items-center justify-center rounded-full border-2 border-surface bg-red-700 text-xl font-extrabold text-white shadow-lg hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          aria-label={t('mapErrors.title')}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true">!</span>
        </button>
      </Tooltip>
      {isOpen && (
        <RailPanel
          id={panelId}
          titleId={`${panelId}-title`}
          title={t('mapErrors.title')}
          description={t('mapErrors.description')}
        >
          <p className="text-sm text-muted">{t('mapErrors.help')}</p>
          <button
            type="button"
            className="button-secondary w-full"
            disabled={!isMapReady || isStyleLoading || isResettingMap}
            onClick={() => {
              closeMapErrorPreview()
              setIsOpen(false)
              onResetMapView()
            }}
          >
            {t('mapErrors.retry')}
          </button>
          {import.meta.env.DEV && isMapErrorPreview && (
            <button
              type="button"
              className="button-secondary w-full"
              onClick={() => {
                closeMapErrorPreview()
                setIsOpen(false)
              }}
            >
              {t('mapErrors.closePreview')}
            </button>
          )}
        </RailPanel>
      )}
    </div>
  )
}
