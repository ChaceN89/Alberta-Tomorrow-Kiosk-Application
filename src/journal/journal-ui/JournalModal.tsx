/**
  File: JournalModal.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Show the journal overlay and coordinate its active page.

  Usage:
  - Rendered by App inside the journal and media-viewer providers.

  Notes:
  - Remains mounted while closed so journal content and state do not move between hosts.
 */

// React
import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useAudioPlayer } from '@/module-tools/media-player/hooks/useAudioPlayer'
import { useJournal } from '@/journal/context/useJournal'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { visibleModules } from '@/modules/registry'
import { useModalFocusTrap } from '@/components/overlays/useModalFocusTrap'
import { JournalPageSwitcher } from './JournalPageSwitcher'
import { JournalPageSheets } from './JournalPageSheets'
import { JournalPageViewport } from './JournalPageViewport'
import { JournalTabs } from './JournalTabs'
import { getExpeditionRowSizes, getTabSpaceRem } from './journalTabLayout'
import { useJournalWidth } from './useJournalWidth'
import { useJournalPageTurn } from './useJournalPageTurn'
import {
  ACHIEVEMENTS_JOURNAL_PAGE_ID,
  ALBERTA_JOURNAL_PAGE_ID,
  type JournalPage,
} from './journalPages'

export function JournalModal() {
  // translation hook
  const { t } = useTranslation('journal')

  // the opening and closing state of the journal modal
  const { isOpen, openJournal, closeJournal, activePageId, selectPage } =
    useJournal()
  const { isOpen: isMediaViewerOpen } = useMediaViewer()
  const { isFullscreen: isPlayerFullscreen } = useAudioPlayer()
  const isUnderlay = isMediaViewerOpen || isPlayerFullscreen

  // expedition progress
  const { isStorageAvailable, getExpeditionProgress } = useExpeditionProgress()

  //dialog references
  const dialogRef = useRef<HTMLDialogElement>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const titleId = useId()
  const [isClosing, setIsClosing] = useState(false)

  // Permanent title, Alberta, and achievements pages precede started expeditions.
  const startedModules = visibleModules.filter(
    (entry) => getExpeditionProgress(entry).status !== 'notStarted',
  )
  // combine the title page and started modules into a single pages array
  const pages: JournalPage[] = [
    { kind: 'title', id: null },
    { kind: 'alberta', id: ALBERTA_JOURNAL_PAGE_ID },
    { kind: 'achievements', id: ACHIEVEMENTS_JOURNAL_PAGE_ID },
    ...startedModules.map((module): JournalPage => ({
      kind: 'expedition',
      id: module.id,
      module,
    })),
  ]
  const activeIndex = Math.max(
    0,
    pages.findIndex((page) => page.id === activePageId),
  )
  const activePage = pages[activeIndex]
  const { turn, endTurn } = useJournalPageTurn(pages, activePage, isOpen)
  // Going back, the old page stays underneath until the new sheet lands on it.
  const basePage = turn?.direction === 'back' ? turn.from : activePage
  const baseIndex = Math.max(
    0,
    pages.findIndex((page) => page.id === basePage.id),
  )
  const entryCount = startedModules.length
  const journalWidth = useJournalWidth(dialogRef)
  const expeditionRowSizes = getExpeditionRowSizes(entryCount, journalWidth)

  useModalFocusTrap(dialogRef, isOpen && !isUnderlay)

  // prevent background scrolling when the journal modal is open
  useEffect(() => {
    if (!isOpen || isUnderlay) return

    const root = document.documentElement
    const previousOverflow = root.style.overflow

    root.style.overflow = 'hidden'

    return () => {
      root.style.overflow = previousOverflow
    }
  }, [isOpen, isUnderlay])

  // scroll to the top of the content when the active page changes
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 })
  }, [activePage?.id])

  // handle the closing animation and state of the journal modal
  const handleClose = () => {
    if (isClosing) return

    setIsClosing(true)
  }

  // The J key opens the journal where it was left, or closes it with the usual animation.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'j') return
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      if (isUnderlay) return

      const target = event.target
      if (
        target instanceof Element &&
        target.closest(
          'input, textarea, select, [contenteditable="true"], [id$="-dev-tools-root"]',
        )
      ) {
        return
      }

      // Leave other modal dialogs alone; the journal's own dialog is allowed.
      const otherDialogOpen = Array.from(
        document.querySelectorAll('dialog[open]'),
      ).some((dialog) => dialog !== dialogRef.current)
      if (otherDialogOpen) return

      event.preventDefault()
      if (isOpen) handleClose()
      else openJournal()
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div
      className={`journal-modal-backdrop ${
        isClosing ? 'journal-modal-backdrop--closing' : ''
      }`}
      hidden={!isOpen}
      inert={!isOpen || isUnderlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <dialog
        ref={dialogRef}
        open={isOpen}
        tabIndex={-1}
        aria-modal={isOpen && !isUnderlay ? true : undefined}
        aria-labelledby={titleId}
        style={
          {
            '--journal-tab-space': `${getTabSpaceRem(expeditionRowSizes.length)}rem`,
          } as CSSProperties
        }
        className={`journal-modal journal-paper h-[calc(90dvh-var(--journal-tab-space))] w-[min(72rem,calc(100vw-3rem))] rounded-2xl border border-line p-0 text-ink shadow-2xl ${
          isClosing ? 'journal-modal--closing' : ''
        }`}
        onAnimationEnd={(event) => {
          if (
            event.target === event.currentTarget &&
            event.animationName === 'journal-slide-out' &&
            isClosing
          ) {
            setIsClosing(false)
            closeJournal()
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            if (
              event.target instanceof Element &&
              event.target.closest('[id$="-dev-tools-root"]')
            ) {
              return
            }

            event.preventDefault()
            handleClose()
          }
        }}
      >
        <h2 id={titleId} className="sr-only">
          {t('titleWithCount', { count: entryCount + 1 })}
        </h2>
        <JournalTabs
          pages={pages}
          activePage={activePage}
          expeditionRowSizes={expeditionRowSizes}
          onSelectPage={selectPage}
          onClose={handleClose}
        />
        <div className="journal-binding" aria-hidden="true" />
        <div className="journal-leaf flex h-full flex-col overflow-hidden rounded-2xl">
          {isOpen && (
            <JournalPageSwitcher
              pages={pages}
              activePage={basePage}
              activeIndex={baseIndex}
              entryCount={entryCount}
            />
          )}
          <JournalPageViewport
            page={basePage}
            entryCount={entryCount}
            isStorageAvailable={isStorageAvailable}
            contentRef={contentRef}
            onNavigate={handleClose}
          />
        </div>
        {turn && (
          <JournalPageSheets
            pages={pages}
            activePage={activePage}
            turn={turn}
            entryCount={entryCount}
            onTurnEnd={endTurn}
            onNavigate={handleClose}
          />
        )}
      </dialog>
    </div>
  )
}
