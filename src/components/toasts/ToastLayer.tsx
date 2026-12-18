/**
  File: ToastLayer.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Render one stable toast container: status or notification.

  Usage:
  - Render both layers once inside GlobalOverlayLayer's persistent host.

  Notes:
  - Both toast layers stay above the media player and app-managed dialogs.
 */

// Notifications
import { Toaster } from 'react-hot-toast'

// Routing
import { useLocation } from 'react-router-dom'

// Application code
import { NOTIFICATION_TOASTER_ID, STATUS_TOASTER_ID } from './toasterIds'

type ToastLayerProps = {
  layer: 'status' | 'notification'
}

const sharedToastStyle = {
  style: {
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-line)',
    borderRadius: '12px',
    color: 'var(--color-ink)',
    width: 'max-content',
    maxWidth: 'calc(100vw - 2rem)',
  },
}

const statusToastOptions = {
  ...sharedToastStyle,
  duration: 2000,
  loading: {
    iconTheme: {
      primary: 'var(--color-pine)',
      secondary: 'var(--color-surface)',
    },
  },
  error: { duration: 5000 },
}

const notificationToastOptions = {
  ...sharedToastStyle,
  duration: 3500,
}

export function ToastLayer({ layer }: ToastLayerProps) {
  const { pathname } = useLocation()
  const isMapRoute =
    pathname === '/explore' ||
    /^\/expeditions\/[^/]+\/explore(?:\/|$)/.test(pathname)

  return layer === 'status' ? (
    <Toaster
      toasterId={STATUS_TOASTER_ID}
      position="top-center"
      containerStyle={{ top: 80, zIndex: 'var(--z-status-toast)' }}
      toastOptions={statusToastOptions}
    />
  ) : (
    <Toaster
      toasterId={NOTIFICATION_TOASTER_ID}
      position="top-left"
      containerStyle={{
        top: isMapRoute ? 64 : 40,
        left: isMapRoute ? 50 : 16,
        right: isMapRoute ? 16 : undefined,
        zIndex: 'var(--z-notification-toast)',
      }}
      toastOptions={notificationToastOptions}
    />
  )
}
