/**
  File: LayerGroup.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show a group of layers as a dropdown, with buttons to turn all of them on or off.

  Usage:
  - Rendered by LayerList for each layer group.

  Notes:
  - Uses an explicit button with aria-expanded rather than a native details element.
  - The on and off buttons work without opening the dropdown.
 */

// React
import { useId } from 'react'
import type { ReactNode } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

type LayerGroupProps = {
  title: string
  visibleCount: number
  totalCount: number
  isOpen: boolean
  onToggleOpen: () => void
  onAllOn: () => void
  onAllOff: () => void
  children: ReactNode
}

export function LayerGroup({
  title,
  visibleCount,
  totalCount,
  isOpen,
  onToggleOpen,
  onAllOn,
  onAllOff,
  children,
}: LayerGroupProps) {
  const { t } = useTranslation('mapping')
  const contentId = useId()

  return (
    <li className="mapping-layers__group">
      <div className="mapping-layers__group-header">
        <button
          type="button"
          className="mapping-layers__group-toggle"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggleOpen}
        >
          <span aria-hidden="true" className="text-xs">
            {isOpen ? '▾' : '▸'}
          </span>
          <span className="mapping-controls__label">{title}</span>
          <span className="mapping-controls__help">
            {t('layers.groupCount', { on: visibleCount, total: totalCount })}
          </span>
        </button>
        <button
          type="button"
          className="mapping-layers__group-action"
          disabled={visibleCount === totalCount}
          aria-label={t('layers.allOnFor', { name: title })}
          onClick={onAllOn}
        >
          {t('layers.allOn')}
        </button>
        <button
          type="button"
          className="mapping-layers__group-action"
          disabled={visibleCount === 0}
          aria-label={t('layers.allOffFor', { name: title })}
          onClick={onAllOff}
        >
          {t('layers.allOff')}
        </button>
      </div>
      {isOpen && (
        <ul id={contentId} className="grid gap-1 pt-1">
          {children}
        </ul>
      )}
    </li>
  )
}
