/**
  File: ProfileDataPanel.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show read-only account, profile, and local-save diagnostics.

  Usage:
  - Opened from the development tools menu.

  Notes:
  - Never display profile values, credentials, or authentication tokens.
 */

// Application code
import { useAccountProfile } from '@/auth/useAccountProfile'
import { useAuth } from '@/auth/useAuth'
import { useAlbertaDiscoveries } from '@/save-data/alberta-discoveries/useAlbertaDiscoveries'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { DevPanel } from './DevPanel'

type ProfileDataPanelProps = {
  onClose: () => void
}

type StatusRowProps = {
  label: string
  value: string
}

function StatusRow({ label, value }: StatusRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-2 last:border-b-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-right text-sm font-medium">{value}</dd>
    </div>
  )
}

export function ProfileDataPanel({ onClose }: ProfileDataPanelProps) {
  const { user, isLoading: isAuthLoading, hasError: hasAuthError } = useAuth()
  const {
    profile,
    isLoading: isProfileLoading,
    hasProfileError,
    hasAvatarError,
  } = useAccountProfile()
  const { isStorageAvailable: isExpeditionStorageAvailable } =
    useExpeditionProgress()
  const { isStorageAvailable: isDiscoveriesStorageAvailable } =
    useAlbertaDiscoveries()

  const authenticationStatus = isAuthLoading
    ? 'Checking…'
    : hasAuthError
      ? 'Could not check authentication'
      : user
        ? 'Signed in'
        : 'Local explorer'

  const profileStatus = !user
    ? 'Not loaded in local-explorer mode'
    : isProfileLoading
      ? 'Loading…'
      : hasProfileError
        ? 'Load failed'
        : profile
          ? 'Loaded'
          : 'No profile record found'

  const avatarStatus = !user
    ? 'Local explorer avatar'
    : isProfileLoading
      ? 'Loading…'
      : hasProfileError
        ? 'Unavailable'
        : hasAvatarError
          ? 'Failed to load; default shown'
          : profile?.avatarKey
            ? 'Custom avatar configured'
            : 'Default avatar'

  const availableProfileFields = profile
    ? [
        {
          label: 'Account type',
          isAvailable: Boolean(profile.accountType),
        },
        {
          label: 'School',
          isAvailable: Boolean(profile.school),
        },
        {
          label: 'Grade',
          isAvailable: Boolean(profile.grade),
        },
        {
          label: 'Curriculum',
          isAvailable: Boolean(profile.curriculum),
        },
        {
          label: 'Teacher',
          isAvailable: Boolean(profile.teacher),
        },
        {
          label: 'Profile picture',
          isAvailable: Boolean(profile.avatarKey),
        },
      ].filter((field) => field.isAvailable)
    : []

  return (
    <DevPanel title="Profile &amp; data status" onBack={onClose}>
      <div className="space-y-4">
        <section aria-labelledby="dev-profile-status-heading">
          <h3
            id="dev-profile-status-heading"
            className="mb-1 font-semibold text-muted"
          >
            Account profile
          </h3>
          <dl>
            <StatusRow label="Authentication" value={authenticationStatus} />
            <StatusRow label="Profile load status" value={profileStatus} />
            <StatusRow label="Profile picture" value={avatarStatus} />
            <StatusRow
              label="Profile source"
              value={
                user
                  ? 'Shared Alberta Tomorrow account (read-only)'
                  : 'Not available in local-explorer mode'
              }
            />
          </dl>
          <div className="mt-3">
            <p className="text-sm font-medium">Available profile fields</p>
            {availableProfileFields.length > 0 ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {availableProfileFields.map((field) => (
                  <li
                    key={field.label}
                    className="rounded-full bg-canvas px-2 py-1 text-xs text-muted"
                  >
                    {field.label}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-muted">
                No profile fields available.
              </p>
            )}
            <p className="mt-2 text-xs text-muted">
              Field names only. Profile values, email, usernames, and
              credentials are not shown.
            </p>
          </div>
        </section>

        <section aria-labelledby="dev-local-data-heading">
          <h3
            id="dev-local-data-heading"
            className="mb-1 font-semibold text-muted"
          >
            Expedition data
          </h3>
          <p className="mb-2 text-sm text-muted">
            Progress, discoveries, and tutorial flags stay in this browser, even
            when signed in.
          </p>
          <dl>
            <StatusRow
              label="Storage location"
              value="This browser's local storage"
            />
            <StatusRow
              label="Expedition progress"
              value={isExpeditionStorageAvailable ? 'Available' : 'Unavailable'}
            />
            <StatusRow
              label="Base map discoveries"
              value={
                isDiscoveriesStorageAvailable ? 'Available' : 'Unavailable'
              }
            />
            <StatusRow
              label="Tutorial completion"
              value="Browser-local (availability not checked here)"
            />
          </dl>
        </section>

        <section aria-labelledby="dev-backend-sync-heading">
          <h3
            id="dev-backend-sync-heading"
            className="mb-1 font-semibold text-muted"
          >
            Backend sync
          </h3>
          <dl>
            <StatusRow
              label="Status"
              value="Not connected; expedition data is not sent to the account."
            />
            <StatusRow
              label="Last backend save"
              value="Not available; no backend save has occurred."
            />
            <StatusRow
              label="Conflict handling"
              value="Not configured; automatic syncing and overwriting are off."
            />
          </dl>
        </section>
      </div>
    </DevPanel>
  )
}
