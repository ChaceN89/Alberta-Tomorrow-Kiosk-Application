/**
  File: useAutoHideNavbar.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Decide when the sticky site navbar slides out of view and when it returns.

  Usage:
  - Navbar reads isHidden to translate itself and calls reveal when it receives focus.

  Notes:
  - Scrolling down past the hide distance hides it; scrolling up or reaching the top shows it.
  - Moving the pointer near the top of the window shows it again.
  - Screens narrower than the lock width always keep the navbar visible.
 */

// React
import { useCallback, useEffect, useState } from 'react'

const HIDE_AFTER_SCROLL = 120 // Pixels scrolled before the navbar may hide.
const REVEAL_ZONE = 80 // Pointer distance from the top that reveals the navbar.
const LOCK_VISIBLE_BELOW_WIDTH = 768 // Narrow screens keep the navbar in view.

export function useAutoHideNavbar() {
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const onScroll = () => {
      const currentScrollY = window.scrollY

      if (window.innerWidth < LOCK_VISIBLE_BELOW_WIDTH || currentScrollY <= 0) {
        setIsHidden(false)
      } else if (
        currentScrollY > lastScrollY &&
        currentScrollY > HIDE_AFTER_SCROLL
      ) {
        setIsHidden(true)
      } else if (currentScrollY < lastScrollY) {
        setIsHidden(false)
      }

      lastScrollY = currentScrollY
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.clientY < REVEAL_ZONE) setIsHidden(false)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  const reveal = useCallback(() => setIsHidden(false), [])

  return { isHidden, reveal }
}
