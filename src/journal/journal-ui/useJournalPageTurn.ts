/**
  File: useJournalPageTurn.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Work out which way the journal page turned so the notebook can animate it.

  Usage:
  - JournalModal passes the active page index and page count, and applies the direction class.

  Notes:
  - The direction clears when the animation ends, so reopening the journal does not replay it.
  - Moving from the last page to the first (or back) counts as a single forward (or back) turn.
 */

// React
import { useState } from 'react'

export type PageTurnDirection = 'forward' | 'back'

export function useJournalPageTurn(activeIndex: number, pageCount: number) {
  const [previousIndex, setPreviousIndex] = useState(activeIndex)
  const [direction, setDirection] = useState<PageTurnDirection | null>(null)

  // Adjusting state while rendering is the supported way to react to a changed value.
  if (activeIndex !== previousIndex) {
    const change = activeIndex - previousIndex
    const wrapped = Math.abs(change) === pageCount - 1 && pageCount > 2

    setPreviousIndex(activeIndex)
    setDirection((wrapped ? -change : change) > 0 ? 'forward' : 'back')
  }

  return { direction, clearDirection: () => setDirection(null) }
}
