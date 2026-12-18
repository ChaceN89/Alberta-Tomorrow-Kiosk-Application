/**
  File: CurrentExpeditionDropdown.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show a navbar menu with the current expedition's icon and name above links to each of its parts.

  Usage:
  - Rendered by Navbar and by the explore map's left rail; it renders nothing without an expedition to show.

  Notes:
  - The expedition is the one in the URL. The navbar also falls back to the one the learner can continue.
  - The rail variant is a round icon-only button that matches the other map rail buttons.
  - Panel styling mirrors the developer tools menu but uses the application theme.
  - Each row ends with a lock, a checkmark, or an X/Y count; locked rows are disabled.
  - Escape, an outside press, or choosing a link closes the menu.
 */

// React
import { useEffect, useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link, useLocation } from 'react-router-dom'

// Application code
import { ModuleSectionIcon } from '@/components/modules/ModuleSectionIcon'
import { SectionStatusMark } from '@/components/modules/SectionStatusMark'
import { getModuleSections } from '@/modules/moduleSections'
import { getModuleSectionStatus } from '@/modules/moduleSectionStatus'
import { visibleModules } from '@/modules/registry'
import { useContinuableExpedition } from '@/modules/useContinuableExpedition'
import { RailPanel } from '@/mapping/components/RailPanel'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { ObjectiveControlAttention } from '@/objectives/components/ObjectiveControlAttention'
import { useModuleObjectiveGuide } from '@/objectives/useModuleObjectiveGuide'
import { useObjectivesVisible } from '@/save-data/objective-preferences/useObjectivesVisible'

type MenuAlignment = 'left' | 'right'

type CurrentExpeditionDropdownProps = {
  variant?: 'navbar' | 'rail' | 'map' | 'drawer'
}

function getMenuAlignment(trigger: HTMLElement): MenuAlignment {
  const rect = trigger.getBoundingClientRect()
  const menuWidth = Math.min(320, window.innerWidth - 32)
  const spaceOnRight = window.innerWidth - rect.left - 16
  const spaceOnLeft = rect.right - 16

  if (spaceOnRight >= menuWidth) return 'left'
  if (spaceOnLeft >= menuWidth) return 'right'
  return spaceOnRight >= spaceOnLeft ? 'left' : 'right'
}

export function CurrentExpeditionDropdown({
  variant = 'navbar',
}: CurrentExpeditionDropdownProps) {
  const { t, i18n } = useTranslation('global')
  const { pathname } = useLocation()
  const continuable = useContinuableExpedition()
  const { getExpeditionProgress, isCheckpointReached } = useExpeditionProgress()
  const [isOpen, setIsOpen] = useState(false)
  const [menuAlignment, setMenuAlignment] = useState<MenuAlignment>('right')
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()
  const routeModuleId = pathname.match(/^\/expeditions\/([^/]+)/)?.[1]
  const module =
    visibleModules.find((entry) => entry.id === routeModuleId) ??
    (variant !== 'rail' && variant !== 'map' ? continuable?.module : undefined)
  const moduleObjectiveGuide = useModuleObjectiveGuide(module)
  const moduleProgress = module ? getExpeditionProgress(module) : null
  const progressPercentage =
    moduleProgress && moduleProgress.total > 0
      ? Math.round((moduleProgress.completed / moduleProgress.total) * 100)
      : 0
  const areObjectivesVisible = useObjectivesVisible()
  const objectiveSection =
    areObjectivesVisible && moduleObjectiveGuide?.destination?.type === 'quiz'
      ? 'quizzes'
      : areObjectivesVisible
        ? moduleObjectiveGuide?.destination?.type
        : undefined
  const isObjectiveDestinationCurrent = Boolean(
    module &&
    objectiveSection &&
    getModuleSections(module).some((section) => {
      const isCurrentSection =
        section.id === 'overview'
          ? pathname === section.path
          : pathname.startsWith(section.path)
      return section.id === objectiveSection && isCurrentSection
    }),
  )
  const showObjectiveAttention = Boolean(
    areObjectivesVisible &&
    moduleObjectiveGuide &&
    !isObjectiveDestinationCurrent,
  )

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      triggerRef.current?.focus()
    }
    const updateMenuAlignment = () => {
      if (triggerRef.current) {
        setMenuAlignment(getMenuAlignment(triggerRef.current))
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', updateMenuAlignment)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', updateMenuAlignment)
    }
  }, [isOpen])

  if (!module) return null

  const ModuleIcon = module.icon
  const moduleTitle = i18n.t(module.titleKey, {
    ns: module.translationNamespace,
    defaultValue: module.titleKey,
  })
  const isCurrent = (sectionId: string, path: string) =>
    sectionId === 'overview' ? pathname === path : pathname.startsWith(path)

  const sectionList = (
    <ul className="space-y-1">
      {getModuleSections(module).map((section) => {
        const isCurrentSection = isCurrent(section.id, section.path)
        const isObjectiveSection =
          objectiveSection === section.id && !isCurrentSection
        const status = getModuleSectionStatus(
          module,
          section.id,
          (checkpointId) => isCheckpointReached(module.id, checkpointId),
        )
        const rowClassName =
          'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium'

        return (
          <li key={section.id}>
            {status.isLocked ? (
              <button
                type="button"
                disabled
                className={`${rowClassName} cursor-not-allowed text-muted opacity-70`}
              >
                {isObjectiveSection && (
                  <span
                    className="grid size-5 shrink-0 place-items-center rounded-full bg-focus text-xs font-bold text-surface"
                    aria-hidden="true"
                  >
                    !
                  </span>
                )}
                <ModuleSectionIcon section={section.id} />
                {t(`sections.${section.id}`)}
                <SectionStatusMark status={status} />
              </button>
            ) : (
              <Link
                to={section.path}
                aria-current={isCurrentSection ? 'page' : undefined}
                className={`${rowClassName} transition-colors hover:bg-canvas motion-reduce:transition-none ${
                  isCurrentSection ? 'bg-canvas text-pine' : 'text-ink'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {isObjectiveSection && (
                  <span
                    className="grid size-5 shrink-0 place-items-center rounded-full bg-focus text-xs font-bold text-surface"
                    aria-hidden="true"
                  >
                    !
                  </span>
                )}
                <ModuleSectionIcon section={section.id} />
                {t(`sections.${section.id}`)}
                <SectionStatusMark status={status} />
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )

  return (
    <div ref={rootRef} className="current-expedition-dropdown relative">
      <button
        key={`${module.id}:${moduleObjectiveGuide?.id ?? 'no-objective'}`}
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={t('sections.label')}
        className={`${showObjectiveAttention ? 'current-expedition-dropdown--attention' : ''} ${
          variant === 'rail'
            ? 'relative flex size-12 items-center justify-center rounded-full border border-line bg-surface text-pine shadow-lg hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'
            : variant === 'drawer'
              ? 'button-secondary relative w-full justify-start gap-3'
              : 'button-secondary current-expedition-dropdown__trigger relative inline-flex h-12 min-h-12 items-center gap-2 px-3 py-0'
        }`}
        onClick={() => {
          if (!isOpen && triggerRef.current) {
            setMenuAlignment(getMenuAlignment(triggerRef.current))
          }
          setIsOpen((open) => !open)
        }}
      >
        <ModuleIcon
          className={`size-6 shrink-0 ${variant === 'rail' ? 'text-pine' : ''}`}
        />
        {showObjectiveAttention && <ObjectiveControlAttention />}
        {variant !== 'rail' && (
          <>
            {t('sections.menu')}
            <span aria-hidden="true" className="text-xs">
              ▾
            </span>
          </>
        )}
      </button>
      {isOpen &&
        (variant === 'rail' || variant === 'map' ? (
          <RailPanel
            as="nav"
            id={menuId}
            titleId={`${menuId}-title`}
            title={moduleTitle}
            icon={<ModuleIcon className="size-8 shrink-0 text-pine" />}
          >
            {sectionList}
          </RailPanel>
        ) : (
          <nav
            id={menuId}
            aria-label={t('sections.label')}
            className={`current-expedition-dropdown__menu absolute z-(--z-content-popover) mt-2 space-y-2 rounded-2xl border border-line bg-surface p-3 shadow-xl ${
              variant === 'drawer'
                ? 'top-full left-0 w-full'
                : `top-full w-80 max-w-[calc(100vw-2rem)] ${
                    menuAlignment === 'right' ? 'right-0' : 'left-0'
                  }`
            }`}
          >
            <div className="flex min-w-0 items-center gap-3 border-b border-line px-2 pb-3">
              <ModuleIcon className="size-8 shrink-0 text-pine" />
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                <span className="min-w-0 font-semibold wrap-anywhere">
                  {moduleTitle}
                </span>
                <span className="shrink-0 text-sm font-semibold text-muted">
                  {progressPercentage}%
                </span>
              </div>
            </div>
            {sectionList}
          </nav>
        ))}
    </div>
  )
}
