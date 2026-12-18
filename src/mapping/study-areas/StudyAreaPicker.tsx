/**
  File: StudyAreaPicker.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show a left-rail button that opens a list of the map's study areas to switch between.

  Usage:
  - Rendered by ExploreMapNavBar in the rail column; it renders nothing when there is only one area.

  Notes:
  - Choosing an area moves the map to its start and applies its starting state.
  - The panel has a title and short description, and marks the current area.
  - Escape or a press outside closes it.
 */

// React
import { useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { StudyAreaIcon } from '@/components/icons/StudyAreaIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { ObjectiveControlAttention } from '@/objectives/components/ObjectiveControlAttention'
import { useObjectiveGuideContext } from '@/objectives/ObjectiveGuideContext'
import { useObjectivesVisible } from '@/save-data/objective-preferences/useObjectivesVisible'
import { RailPanel } from '../components/RailPanel'
import { useDismissiblePanel } from '../components/useDismissiblePanel'
import { useMapControls } from '../components/MapControlsContext'
import { useStudyAreaContext } from './StudyAreaContext'

export function StudyAreaPicker() {
  const { t } = useTranslation('mapping')
  const { i18n } = useTranslation()
  const { areas, activeArea, namespace, selectArea } = useStudyAreaContext()
  const { isMapReady, isStyleLoading, isResettingMap } = useMapControls()
  const objectiveGuide = useObjectiveGuideContext()
  const areObjectivesVisible = useObjectivesVisible()
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  useDismissiblePanel(isOpen, setIsOpen, rootRef, triggerRef)

  if (areas.length < 2) return null

  const isDisabled = !isMapReady || isStyleLoading || isResettingMap
  const shouldCallAttention =
    areObjectivesVisible &&
    objectiveGuide?.studyArea !== undefined &&
    objectiveGuide.studyArea?.id !== activeArea.id
  const translate = (key: string) =>
    i18n.t(key, { ns: namespace, defaultValue: key })

  return (
    <div ref={rootRef} className="relative">
      <Tooltip text={t('studyAreas.title')} placement="right">
        <button
          ref={triggerRef}
          type="button"
          className="relative flex size-12 items-center justify-center rounded-full border border-line bg-surface text-pine shadow-lg hover:bg-canvas"
          aria-label={t('studyAreas.title')}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <StudyAreaIcon />
          {shouldCallAttention && <ObjectiveControlAttention />}
        </button>
      </Tooltip>
      {isOpen && (
        <RailPanel
          id={panelId}
          titleId={`${panelId}-title`}
          title={t('studyAreas.select')}
          description={t('studyAreas.selectDescription')}
        >
          <ul className="space-y-1">
            {areas.map((area) => {
              const isActive = area.id === activeArea.id
              const isObjectiveArea =
                areObjectivesVisible &&
                !isActive &&
                objectiveGuide?.studyArea?.id === area.id

              return (
                <li key={area.id}>
                  <button
                    type="button"
                    disabled={isDisabled}
                    aria-current={isActive ? 'true' : undefined}
                    className="block w-full rounded-lg px-3 py-2 text-left hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-50 aria-current:bg-canvas"
                    onClick={() => {
                      if (!isActive) selectArea(area.id)
                      setIsOpen(false)
                    }}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      {isObjectiveArea && (
                        <span
                          className="grid size-5 shrink-0 place-items-center rounded-full bg-focus text-xs font-bold text-surface"
                          aria-hidden="true"
                        >
                          !
                        </span>
                      )}
                      {translate(area.titleKey)}
                      {isActive && (
                        <span className="sr-only">
                          {' '}
                          ({t('studyAreas.current')})
                        </span>
                      )}
                    </span>
                    <span className="block text-sm text-muted">
                      {translate(area.descriptionKey)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </RailPanel>
      )}
    </div>
  )
}
