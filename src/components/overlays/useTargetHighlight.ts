/**
  File: useTargetHighlight.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Apply a code-controlled highlight marker to a selector-matched target.

  Usage:
  - Activate an error or tutorial highlight while its target is in use.

  Notes:
  - The previous marker is restored when the highlight is removed.
 */

// React
import { useEffect } from 'react'

export type TargetHighlightTone = 'error' | 'tutorial'

type UseTargetHighlightOptions = {
  selector: string | null
  active: boolean
  tone: TargetHighlightTone
}

export function useTargetHighlight({
  selector,
  active,
  tone,
}: UseTargetHighlightOptions) {
  useEffect(() => {
    if (!active || !selector) return

    const target = document.querySelector(selector)
    if (!target) return

    const previousTone = target.getAttribute('data-target-highlight')
    target.setAttribute('data-target-highlight', tone)

    return () => {
      if (target.getAttribute('data-target-highlight') !== tone) return
      if (previousTone === null) {
        target.removeAttribute('data-target-highlight')
      } else {
        target.setAttribute('data-target-highlight', previousTone)
      }
    }
  }, [active, selector, tone])
}
