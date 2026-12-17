/**
  File: LayerInspectorPopup.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show a popup listing each layer under the pointer and the names of the parts there.

  Usage:
  - Rendered inside the map by LayerInspector.

  Notes:
  - A hover popup lets the pointer pass through; a pinned popup has a close button.
 */

// Map library
import { Popup } from 'react-map-gl/maplibre'

// Localization
import { useTranslation } from 'react-i18next'

type LayerInspectorPopupProps = {
  coordinates: [number, number]
  isPinned: boolean
  sections: readonly { id: string; title: string; names: readonly string[] }[]
  onClose: () => void
}

const SHOW_ALL_THRESHOLD = 5
const COLLAPSED_NAMES_PER_LAYER = 4

export function LayerInspectorPopup({
  coordinates,
  isPinned,
  sections,
  onClose,
}: LayerInspectorPopupProps) {
  const { t } = useTranslation('mapping')

  return (
    <Popup
      longitude={coordinates[0]}
      latitude={coordinates[1]}
      anchor="bottom"
      offset={14}
      closeButton={false}
      closeOnClick={false}
      focusAfterOpen={false}
      maxWidth="22rem"
      className={`mapping-layer-popup${isPinned ? ' mapping-layer-popup--pinned' : ''}`}
    >
      {isPinned && (
        <button
          type="button"
          className="mapping-layer-popup__close"
          aria-label={t('layers.closeInfo')}
          onClick={onClose}
        >
          ×
        </button>
      )}
      <div className={`space-y-2 ${isPinned ? 'pe-8' : ''}`}>
        {sections.map((section) => (
          <section key={section.id}>
            <h3 className="text-xs font-semibold tracking-wide text-muted uppercase underline">
              {section.title}
            </h3>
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
                    count: section.names.length - COLLAPSED_NAMES_PER_LAYER,
                  })}
                </li>
              )}
            </ul>
          </section>
        ))}
      </div>
    </Popup>
  )
}
