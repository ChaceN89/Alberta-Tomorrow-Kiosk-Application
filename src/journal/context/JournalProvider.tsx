/**
  File: JournalProvider.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Control journal navigation and present notifications for progress changes.

  Usage:
  - Wrap application routes inside ExpeditionProgressProvider.

  Notes:
  - Owns journal UI state; checkpoint progress and persistence stay in save-data.
 */

// React
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

// Notifications
import { toast } from 'react-hot-toast'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { JournalToast } from '../journal-ui/JournalToast'
import { closeTransientOverlays } from '@/components/overlays/closeTransientOverlays'
import { NOTIFICATION_TOASTER_ID } from '@/components/toasts/toasterIds'
import {
  useExpeditionProgress,
  type ExpeditionProgressChange,
} from '@/save-data/expedition-progress'
import { visibleModules } from '@/modules/registry'
import type { LearningModule } from '@/modules/types'
import { JournalContext } from './useJournal'
import {
  ACHIEVEMENTS_JOURNAL_PAGE_ID,
  ALBERTA_JOURNAL_PAGE_ID,
} from '../journal-ui/journalPages'

type JournalProviderProps = {
  children: ReactNode
}

export function JournalProvider({ children }: JournalProviderProps) {
  // Translation, system for the journal provider
  const { t, i18n } = useTranslation('journal')

  // Expedition progress system
  const { progress, subscribeToChanges } = useExpeditionProgress()

  // Journal open state
  const [isOpen, setIsOpen] = useState(false)

  // Active journal destination; Alberta discoveries are not a module.
  const [activePageId, setActivePageId] = useState<string | null>(null)

  // Journal toast sequence
  const journalToastSequence = useRef(0)

  // Open the journal and optionally set the active module- this can be called from any part of the application
  const openJournal = useCallback(
    (moduleId?: string) => {
      if (moduleId !== undefined) {
        setActivePageId(
          moduleId === ALBERTA_JOURNAL_PAGE_ID ||
            moduleId === ACHIEVEMENTS_JOURNAL_PAGE_ID
            ? moduleId
            : visibleModules.some((entry) => entry.id === moduleId) &&
                progress[moduleId]
              ? moduleId
              : null,
        )
      }

      setIsOpen(true)
    },
    [progress],
  )

  // Close the journal
  const closeJournal = useCallback(() => {
    setIsOpen(false)
  }, [])

  // Show a toast notification for journal progress changes - Journal Update or other relevant events
  const showJournalToast = useCallback(
    (module: LearningModule, change: ExpeditionProgressChange) => {
      const title = i18n.t('title', { ns: module.translationNamespace })
      const message =
        change.kind === 'started'
          ? t('toastStarted')
          : change.progress.status === 'complete'
            ? t('toastCompleted')
            : t('toastUpdated')
      const toastId = `journal-${journalToastSequence.current++}`

      // Display the toast notification using the JournalToast component
      toast(
        <JournalToast
          message={message}
          title={title}
          moduleIcon={module.icon}
          progress={change.progress}
          onViewJournal={() => {
            // Clear any viewer, flashlight, or fullscreen player so the journal is not opened behind it.
            closeTransientOverlays()
            // The toast may outlive openJournal's pre-change progress snapshot.
            setActivePageId(module.id)
            setIsOpen(true)
            toast.dismiss(toastId, NOTIFICATION_TOASTER_ID)
          }}
        />,
        {
          id: toastId,
          toasterId: NOTIFICATION_TOASTER_ID,
        },
      )
    },
    [i18n, t],
  )

  // Subscribe to expedition progress changes and show journal toasts accordingly
  useEffect(
    () =>
      subscribeToChanges((change) => {
        const module = visibleModules.find(
          (entry) => entry.id === change.moduleId,
        )

        if (!module) {
          console.warn(
            `Unknown journal module "${change.moduleId}" received a progress change.`,
          )
          return
        }

        showJournalToast(module, change)
      }),
    [showJournalToast, subscribeToChanges],
  )

  // Select a permanent page or an expedition.
  const selectPage = useCallback((pageId: string | null) => {
    setActivePageId(
      pageId === ALBERTA_JOURNAL_PAGE_ID ||
        pageId === ACHIEVEMENTS_JOURNAL_PAGE_ID ||
        (pageId !== null && visibleModules.some((entry) => entry.id === pageId))
        ? pageId
        : null,
    )
  }, [])

  // Memoize the context value to avoid unnecessary re-renders
  const contextValue = useMemo(
    () => ({
      isOpen,
      activePageId,
      openJournal,
      closeJournal,
      selectPage,
    }),
    [activePageId, closeJournal, isOpen, openJournal, selectPage],
  )

  // a wrapper around the children components providing the journal context
  return (
    <JournalContext.Provider value={contextValue}>
      {children}
    </JournalContext.Provider>
  )
}
