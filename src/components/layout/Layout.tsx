/**
  File: Layout.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Compose the skip link, navbar, routed page, footer, and route-level overlays.

  Usage:
  - Wraps the routed pages registered in App.

  Notes:
  - None.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Outlet } from 'react-router-dom'

// Application code
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { OverlayScrollbar } from './OverlayScrollbar'

export function Layout() {
  const { t } = useTranslation('global')

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Skip link for accessibility */}
      <a href="#main-content" className="skip-link">
        {t('navigation.skip')}
      </a>

      {/* Navbar for site navigation */}
      <Navbar />

      {/* main content container - has the outlet for routed pages */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-app flex-1 px-6 py-10 md:py-14"
      >
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* Custom overlay scrollbar component */}
      <OverlayScrollbar />
    </div>
  )
}
