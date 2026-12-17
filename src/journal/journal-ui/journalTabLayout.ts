/**
  File: journalTabLayout.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Fit expedition tabs into rows by the width available, and size the space the rows need above the journal.

  Usage:
  - JournalModal measures its width, calls getExpeditionRowSizes, and passes the result to JournalTabs.

  Notes:
  - Expedition tabs share the front row with the Journal, Map, and Achievements tabs until they run out of room.
  - Overflow goes to rows behind; each back row is indented a little more, so it holds slightly fewer tabs.
  - Widths are estimates in pixels that match the tab styles in journal-notebook.css.
  - Each extra row sits behind the one in front and rises 3.5rem higher.
 */
const TEXT_TABS_WIDTH_PX = 380 // Journal, Map, and Achievements tabs plus their gaps.
const EXPEDITION_TAB_WIDTH_PX = 60 // A 56px icon tab plus its gap.
const CLOSE_BUTTON_ALLOWANCE_PX = 112 // Space kept clear for the close button at the row's end.
const TABS_LEFT_OFFSET_PX = 68 // The tab row starts 4.25rem inside the journal.
const ROW_INDENT_PX = 40 // How much further right each back row starts.

const BASE_TAB_SPACE_REM = 3 // Height of the front row of tabs.
const ROW_RISE_REM = 3.5 // How much higher each row behind peeks out.

// How many expedition tabs go in each row, front row first. Always at least one per row.
export function getExpeditionRowSizes(
  expeditionCount: number,
  journalWidthPx: number,
): number[] {
  const usable =
    journalWidthPx - TABS_LEFT_OFFSET_PX - CLOSE_BUTTON_ALLOWANCE_PX
  const sizes: number[] = []
  let remaining = expeditionCount
  let row = 0

  do {
    const taken = row === 0 ? TEXT_TABS_WIDTH_PX : row * ROW_INDENT_PX
    const capacity = Math.max(
      1,
      Math.floor((usable - taken) / EXPEDITION_TAB_WIDTH_PX),
    )
    const count = Math.min(remaining, capacity)

    sizes.push(count)
    remaining -= count
    row += 1
  } while (remaining > 0)

  return sizes
}

// Space the journal leaves above itself so every row of tabs stays on screen.
export function getTabSpaceRem(rowCount: number) {
  return BASE_TAB_SPACE_REM + (rowCount - 1) * ROW_RISE_REM
}
