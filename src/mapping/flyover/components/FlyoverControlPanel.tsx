/**
  File: FlyoverControlPanel.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show flight controls from a compact button in the Explore map top row.

  Usage:
  - Rendered by ExploreMapNavBar while flyover mode is active.

  Notes:
  - Uses the shared map rail-panel layout and dismissal behavior.
 */

// React
import { useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { GloveIcon } from '@/components/icons/GloveIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { RailPanel } from '@/mapping/components/RailPanel'
import { useDismissiblePanel } from '@/mapping/components/useDismissiblePanel'

const CONTROLS = [
  { key: 'W', labelKey: 'flyover.controls.descend' },
  { key: 'S', labelKey: 'flyover.controls.climb' },
  { key: 'A', labelKey: 'flyover.controls.left' },
  { key: 'D', labelKey: 'flyover.controls.right' },
  { key: 'drag', labelKey: 'flyover.controls.drag' },
  { key: 'rightMouse', labelKey: 'flyover.controls.freeLook' },
  { key: 'wheel', labelKey: 'flyover.controls.zoom' },
  { key: 'up', labelKey: 'flyover.controls.faster' },
  { key: 'down', labelKey: 'flyover.controls.slower' },
  { key: 'P', labelKey: 'flyover.controls.pause' },
  { key: 'escape', labelKey: 'flyover.controls.exit' },
] as const

export function FlyoverControlPanel() {
  const { t } = useTranslation('mapping')
  const controlsId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  useDismissiblePanel(isOpen, setIsOpen, rootRef, triggerRef)

  const getKeyLabel = (key: (typeof CONTROLS)[number]['key']) => {
    switch (key) {
      case 'drag':
        return (
          <span aria-label={t('flyover.keys.drag')}>
            <GloveIcon />
          </span>
        )
      case 'rightMouse':
        return t('flyover.keys.rightMouse')
      case 'wheel':
        return t('flyover.keys.wheel')
      case 'up':
        return '↑'
      case 'down':
        return '↓'
      case 'escape':
        return t('flyover.keys.escape')
      default:
        return key
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <Tooltip
        text={t(isOpen ? 'flyover.hideControls' : 'flyover.showControls')}
      >
        <button
          ref={triggerRef}
          type="button"
          className="flex size-12 items-center justify-center rounded-xl border border-line bg-surface text-pine shadow-lg hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          aria-label={t(
            isOpen ? 'flyover.hideControls' : 'flyover.showControls',
          )}
          aria-expanded={isOpen}
          aria-controls={controlsId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <GloveIcon className="size-6" />
        </button>
      </Tooltip>
      {isOpen && (
        <RailPanel
          id={controlsId}
          titleId={`${controlsId}-title`}
          title={t('flyover.title')}
          description={t('flyover.controlsTooltip')}
          icon={<GloveIcon className="size-7 shrink-0 text-pine" />}
        >
          <ul className="mapping-flyover-panel__controls">
            {CONTROLS.map(({ key, labelKey }) => (
              <li key={key} className="mapping-flyover-panel__control">
                <kbd className="mapping-flyover-panel__key">
                  {getKeyLabel(key)}
                </kbd>
                <span>{t(labelKey)}</span>
              </li>
            ))}
          </ul>
        </RailPanel>
      )}
    </div>
  )
}
