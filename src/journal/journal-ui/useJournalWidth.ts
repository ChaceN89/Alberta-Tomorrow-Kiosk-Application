/**
  File: useJournalWidth.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Track the journal dialog's width so the tabs can be fitted into rows.

  Usage:
  - JournalModal passes its dialog ref and uses the width to size the tab rows.

  Notes:
  - Starts from an estimate based on the window so the first paint is close.
  - A hidden dialog reports zero width, which is ignored so closing does not reshuffle the tabs.
 */

// React
import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

const JOURNAL_MAX_WIDTH_PX = 72 * 16
const WINDOW_MARGIN_PX = 48

export function useJournalWidth(dialogRef: RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(() =>
    Math.min(JOURNAL_MAX_WIDTH_PX, window.innerWidth - WINDOW_MARGIN_PX),
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width)
      if (next > 0) setWidth(next)
    })

    observer.observe(dialog)

    return () => observer.disconnect()
  }, [dialogRef])

  return width
}
