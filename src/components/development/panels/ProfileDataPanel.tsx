/**
  File: ProfileDataPanel.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Show read-only account, profile, and local-save diagnostics.

  Usage:
  - Opened from the development tools menu.

  Notes:
  - Never display profile values, credentials, or authentication tokens.
 */

// Localization
import { useTranslation } from 'react-i18next'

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
  const { t } = useTranslation('development')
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
    ? t('profileData.checking')
    : hasAuthError
      ? t('profileData.authenticationError')
      : user
        ? t('profileData.signedIn')
        : t('profileData.localExplorer')

  const profileStatus = !user
    ? t('profileData.profileNotLoaded')
    : isProfileLoading
      ? t('profileData.loading')
      : hasProfileError
        ? t('profileData.profileError')
        : profile
          ? t('profileData.profileLoaded')
          : t('profileData.profileMissing')

  const avatarStatus = !user
    ? t('profileData.localAvatar')
    : isProfileLoading
      ? t('profileData.loading')
      : hasProfileError
        ? t('profileData.unavailable')
        : hasAvatarError
          ? t('profileData.avatarError')
          : profile?.avatarKey
            ? t('profileData.customAvatar')
            : t('profileData.defaultAvatar')

  const availableProfileFields = profile
    ? [
        {
          label: t('profileData.fields.accountType'),
          isAvailable: Boolean(profile.accountType),
        },
        {
          label: t('profileData.fields.school'),
          isAvailable: Boolean(profile.school),
        },
        {
          label: t('profileData.fields.grade'),
          isAvailable: Boolean(profile.grade),
        },
        {
          label: t('profileData.fields.curriculum'),
          isAvailable: Boolean(profile.curriculum),
        },
        {
          label: t('profileData.fields.teacher'),
          isAvailable: Boolean(profile.teacher),
        },
        {
          label: t('profileData.fields.avatar'),
          isAvailable: Boolean(profile.avatarKey),
        },
      ].filter((field) => field.isAvailable)
    : []

  return (
    <DevPanel title={t('profileData.title')} onBack={onClose}>
      <div className="space-y-4">
        <section aria-labelledby="dev-profile-status-heading">
          <h3
            id="dev-profile-status-heading"
            className="mb-1 font-semibold text-muted"
          >
            {t('profileData.profileSection')}
          </h3>
          <dl>
            <StatusRow
              label={t('profileData.authentication')}
              value={authenticationStatus}
            />
            <StatusRow
              label={t('profileData.accountProfile')}
              value={profileStatus}
            />
            <StatusRow label={t('profileData.avatar')} value={avatarStatus} />
            <StatusRow
              label={t('profileData.profileSource')}
              value={
                user
                  ? t('profileData.sharedProfileSource')
                  : t('profileData.noProfileSource')
              }
            />
          </dl>
          <div className="mt-3">
            <p className="text-sm font-medium">
              {t('profileData.availableFields')}
            </p>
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
                {t('profileData.noAvailableFields')}
              </p>
            )}
            <p className="mt-2 text-xs text-muted">
              {t('profileData.privacyNote')}
            </p>
          </div>
        </section>

        <section aria-labelledby="dev-local-data-heading">
          <h3
            id="dev-local-data-heading"
            className="mb-1 font-semibold text-muted"
          >
            {t('profileData.localDataSection')}
          </h3>
          <p className="mb-2 text-sm text-muted">
            {t('profileData.localDataDescription')}
          </p>
          <dl>
            <StatusRow
              label={t('profileData.storageLocation')}
              value={t('profileData.browserStorage')}
            />
            <StatusRow
              label={t('profileData.expeditionProgress')}
              value={t(
                isExpeditionStorageAvailable
                  ? 'profileData.available'
                  : 'profileData.unavailable',
              )}
            />
            <StatusRow
              label={t('profileData.mapDiscoveries')}
              value={t(
                isDiscoveriesStorageAvailable
                  ? 'profileData.available'
                  : 'profileData.unavailable',
              )}
            />
            <StatusRow
              label={t('profileData.tutorialFlags')}
              value={t('profileData.tutorialStorage')}
            />
          </dl>
        </section>

        <section aria-labelledby="dev-backend-sync-heading">
          <h3
            id="dev-backend-sync-heading"
            className="mb-1 font-semibold text-muted"
          >
            {t('profileData.syncSection')}
          </h3>
          <dl>
            <StatusRow
              label={t('profileData.backendSync')}
              value={t('profileData.syncNotConnected')}
            />
            <StatusRow
              label={t('profileData.lastBackendSave')}
              value={t('profileData.noBackendSave')}
            />
            <StatusRow
              label={t('profileData.conflictHandling')}
              value={t('profileData.conflictNotConfigured')}
            />
          </dl>
        </section>
      </div>
    </DevPanel>
  )
}
