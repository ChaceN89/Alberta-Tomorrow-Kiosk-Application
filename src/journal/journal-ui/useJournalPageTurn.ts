/**
  File: useJournalPageTurn.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Track a journal page turn: the page it came from, which way it turns, and how many pages it jumps.

  Usage:
  - JournalModal passes the pages and the active page; JournalPageSheets animates the turn.

  Notes:
  - Direction follows page order only: moving to a later page turns forward, an earlier page back.
  - The distance lets the animation show a short stack of sheets when several pages are skipped.
  - No turn is created while the journal is closed, on the render that opens it (so opening straight to a page
    does not animate), or when the player prefers reduced motion.
 */

// React
import { useState } from 'react'

// Application code
import type { JournalPage } from './journalPages'

export type PageTurnDirection = 'forward' | 'back'

export type PageTurn = {
  from: JournalPage // The page that was showing before the change.
  direction: PageTurnDirection
  distance: number // How many pages the turn jumps; at least 1.
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useJournalPageTurn(
  pages: readonly JournalPage[],
  activePage: JournalPage,
  isOpen: boolean,
) {
  const [previousPage, setPreviousPage] = useState(activePage)
  const [turn, setTurn] = useState<PageTurn | null>(null)
  const [wasOpen, setWasOpen] = useState(isOpen)

  // Adjusting state while rendering is the supported way to react to a changed value.
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen)
    if (!isOpen) setTurn(null)
  }

  if (activePage.id !== previousPage.id) {
    const fromIndex = pages.findIndex((page) => page.id === previousPage.id)
    const toIndex = pages.findIndex((page) => page.id === activePage.id)

    setPreviousPage(activePage)
    setTurn(
      isOpen && wasOpen && fromIndex >= 0 && !prefersReducedMotion()
        ? {
            from: previousPage,
            direction: toIndex > fromIndex ? 'forward' : 'back',
            distance: Math.max(1, Math.abs(toIndex - fromIndex)),
          }
        : null,
    )
  }

  return { turn, endTurn: () => setTurn(null) }
}
