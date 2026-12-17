/**
  File: main.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Nov 5, 2026

  Description:
  - Browser entry point: load translations and global styles, create the React root, and mount the app.
  - StrictMode checks development behavior; App owns startup and render recovery.
  - Global development tools remain mounted above the startup splash.

  Usage:
  - Loads translations and styles before mounting App in the browser.

  Notes:
  - None.
 */

// React
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Styles
import '@/styles/global.css'
import '@/styles/mapping/controls.css'
import '@/styles/mapping/flyover.css'
import '@/styles/mapping/points-of-interest.css'
import '@/styles/mapping/hotspots.css'
import '@/styles/journal-notebook.css'
import '@/styles/spashScreen.css'
import '@/styles/tutorials.css'

// Initialization
import './i18n'

// Application code
import { App } from './App'
import { applySavedDarkMode } from './theme/appearance'

applySavedDarkMode()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
