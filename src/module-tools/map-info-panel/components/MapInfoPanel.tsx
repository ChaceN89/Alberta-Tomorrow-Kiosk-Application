/**
  File: MapInfoPanel.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render titled, authored map location content in an anchored panel.

  Usage:
  - Rendered by MapInfoPanelProvider while a POI is selected.

  Notes:
  - Content is rendered as React nodes instead of raw HTML.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'
import type { MapInfoPanelContent } from '../provider/types'

type MapInfoPanelProps = {
  content: MapInfoPanelContent
  isOpen: boolean
  onClose: () => void
}

export function MapInfoPanel({ content, isOpen, onClose }: MapInfoPanelProps) {
  const { t } = useTranslation('moduleTools')

  return (
    <section
      className={`map-info-panel ${
        isOpen ? 'map-info-panel--open' : 'map-info-panel--closing'
      }`}
      aria-labelledby="map-info-panel-title"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-6">
        <h2 id="map-info-panel-title" className="text-xl">
          {content.title}
          {content.isComplete && (
            <span className="ms-2 inline-flex text-pine" role="status">
              <span aria-hidden="true">✓</span>
              <span className="sr-only">{t('mapInfoPanel.complete')}</span>
            </span>
          )}
        </h2>
        <CloseButton label={t('mapInfoPanel.close')} onClick={onClose} />
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto p-5 md:p-6">
        {content.content}
      </div>
    </section>
  )
}
