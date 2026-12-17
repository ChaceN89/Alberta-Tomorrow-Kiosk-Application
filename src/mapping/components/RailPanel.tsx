/**
  File: RailPanel.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the shared dropdown panel for the map's rail buttons: title, underline, then content.

  Usage:
  - Wrap the content of every rail dropdown (menu, map settings, layers, study areas, sections).

  Notes:
  - Owns all panel styling, so panels pass only a title and content.
  - An optional description sits directly under the title, above the underline.
  - The body scrolls when the content is taller than the screen allows.
 */

// React
import type { ReactNode, Ref } from 'react'

type RailPanelProps = {
  as?: 'section' | 'nav'
  id: string
  title: ReactNode
  titleId: string
  icon?: ReactNode // Shown before the title, such as an expedition's icon.
  description?: string
  panelRef?: Ref<HTMLElement>
  ariaLabel?: string // Only for panels whose title is not their accessible name.
  children: ReactNode
}

export function RailPanel({
  as: Tag = 'section',
  id,
  title,
  titleId,
  icon,
  description,
  panelRef,
  ariaLabel,
  children,
}: RailPanelProps) {
  return (
    <Tag
      ref={panelRef as Ref<HTMLElement & HTMLDivElement>}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : titleId}
      className="mapping-rail-panel"
    >
      <header className="mapping-rail-panel__header">
        <h2 id={titleId} className="mapping-rail-panel__title">
          {icon}
          <span className="min-w-0 wrap-anywhere">{title}</span>
        </h2>
        {description && (
          <p className="mapping-rail-panel__description">{description}</p>
        )}
      </header>
      <div className="mapping-rail-panel__body">{children}</div>
    </Tag>
  )
}
