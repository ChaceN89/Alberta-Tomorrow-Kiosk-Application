/**
  File: JournalPageSheets.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Animate a page turn as one or more sheets flipping around the notebook binding.

  Usage:
  - Rendered by JournalModal above the page body while a turn is in progress.

  Notes:
  - Each sheet is the whole page: the page switcher bar and the ruled body, but not the tabs.
  - Going forward, the old page flips away to reveal the new page underneath.
  - Going back, the new page flips in over the old page.
  - Jumping several pages adds blank sheets (up to three in all) that flip a moment apart.
  - Sheets are duplicates, so they are hidden from assistive technology and inert.
  - The layer does not clip, so a turning sheet may swing past the edges of the journal.
 */

// React
import type { CSSProperties } from 'react'

// Application code
import { JournalPageContent } from './JournalPageContent'
import { JournalPageSwitcher } from './JournalPageSwitcher'
import type { JournalPage } from './journalPages'
import type { PageTurn } from './useJournalPageTurn'

const MAX_SHEETS = 3
const SHEET_STAGGER_MS = 60
const SWITCHER_HEIGHT = '5.0625rem' // Matches the page switcher bar so blank sheets line up.

type JournalPageSheetsProps = {
  pages: readonly JournalPage[]
  activePage: JournalPage
  turn: PageTurn
  entryCount: number
  onTurnEnd: () => void
  onNavigate: () => void
}

type SheetFaceProps = {
  pages: readonly JournalPage[]
  page: JournalPage | null // Null draws a blank sheet.
  entryCount: number
  onNavigate: () => void
}

function SheetFace({ pages, page, entryCount, onNavigate }: SheetFaceProps) {
  return (
    <div className="journal-paper journal-leaf flex h-full flex-col overflow-hidden rounded-2xl border border-line">
      {page ? (
        <JournalPageSwitcher
          pages={pages}
          activePage={page}
          activeIndex={Math.max(
            0,
            pages.findIndex((entry) => entry.id === page.id),
          )}
          entryCount={entryCount}
        />
      ) : (
        <div
          className="journal-page-inset shrink-0 border-b border-line"
          style={{ height: SWITCHER_HEIGHT }}
        />
      )}
      <div className="journal-page-viewport">
        <div className="journal-ruled journal-page-inset absolute inset-0 overflow-hidden p-4 md:p-6">
          {page && (
            <div className="journal-page">
              <JournalPageContent
                page={page}
                entryCount={entryCount}
                onNavigate={onNavigate}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function JournalPageSheets({
  pages,
  activePage,
  turn,
  entryCount,
  onTurnEnd,
  onNavigate,
}: JournalPageSheetsProps) {
  const isForward = turn.direction === 'forward'
  const sheetCount = Math.min(turn.distance, MAX_SHEETS)
  // The sheet carrying the real page: first to flip going forward, last to land going back.
  const pageSlot = isForward ? 0 : sheetCount - 1
  const flippingPage = isForward ? turn.from : activePage

  return (
    <div className="journal-turn-layer" aria-hidden="true">
      {Array.from({ length: sheetCount }, (_, slot) => (
        <div
          key={slot}
          inert
          className={`journal-flip journal-flip--${isForward ? 'away' : 'in'}`}
          style={
            {
              '--journal-flip-delay': `${slot * SHEET_STAGGER_MS}ms`,
              zIndex: isForward ? sheetCount - slot : slot + 1,
            } as CSSProperties
          }
          onAnimationEnd={(event) => {
            const isFlip =
              event.animationName === 'journal-flip-away' ||
              event.animationName === 'journal-flip-in'

            // The last sheet to start is the last to finish.
            if (isFlip && slot === sheetCount - 1) onTurnEnd()
          }}
        >
          <SheetFace
            pages={pages}
            page={slot === pageSlot ? flippingPage : null}
            entryCount={entryCount}
            onNavigate={onNavigate}
          />
        </div>
      ))}
    </div>
  )
}
