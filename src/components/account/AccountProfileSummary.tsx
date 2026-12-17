/**
  File: AccountProfileSummary.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Show shared account details and avatar, or the local explorer identity.

  Usage:
  - Reused by the profile page and the logged-in login page.

  Notes:
  - Only fields available in the shared Alberta Tomorrow profile are displayed.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useAccountProfile } from '@/auth/useAccountProfile'
import { useAuth } from '@/auth/useAuth'

export function AccountProfileSummary() {
  const { t } = useTranslation('account')
  const { user, isLoading: isAuthLoading } = useAuth()
  const {
    profile,
    isLoading,
    hasProfileError,
    avatarUrl,
    hasAvatarError,
    handleAvatarImageError,
  } = useAccountProfile()

  const displayName = isAuthLoading
    ? t('profile.loading')
    : [profile?.firstName, profile?.lastName]
        .filter((name): name is string => Boolean(name))
        .join(' ') ||
      user?.username ||
      t('profile.guestName')

  const accountType = profile?.accountType?.toLowerCase()
  const accountTypeLabel = isAuthLoading
    ? null
    : !user
      ? t('accountProfile.types.guest')
      : accountType === 'student'
        ? t('accountProfile.types.student')
        : accountType === 'teacher'
          ? t('accountProfile.types.teacher')
          : accountType === 'general public'
            ? t('accountProfile.types.generalPublic')
            : (profile?.accountType ??
              t('accountProfile.types.albertaTomorrowAccount'))

  const fields = profile
    ? [
        {
          key: 'email',
          label: t('accountProfile.email'),
          value: profile.email,
        },
        {
          key: 'grade',
          label: t('accountProfile.grade'),
          value: profile.grade,
        },
        {
          key: 'school',
          label: t('accountProfile.school'),
          value: profile.school,
        },
        {
          key: 'curriculum',
          label: t('accountProfile.curriculum'),
          value: profile.curriculum,
        },
        {
          key: 'teacher',
          label: t('accountProfile.teacher'),
          value: profile.teacher,
        },
      ].filter((field) => field.value)
    : []

  const hasAdditionalDetails = fields.length > 0 || Boolean(profile?.objective)

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <div className="flex shrink-0 flex-col items-center gap-2 sm:w-24">
          <img
            src={avatarUrl}
            alt={t('profile.avatarAlt')}
            className="size-20 rounded-full border border-line object-cover"
            onError={handleAvatarImageError}
            referrerPolicy="no-referrer"
          />
          {accountTypeLabel && (
            <p className="text-center text-xs font-semibold uppercase tracking-wide text-muted">
              {accountTypeLabel}
            </p>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1 text-center sm:pt-2 sm:text-left">
          <h2 className="wrap-break-word">{displayName}</h2>
          {!isAuthLoading && (
            <p className="text-sm text-muted">
              {user ? t('profile.loggedIn') : t('profile.guestDescription')}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {user && isLoading && (
          <p role="status" className="text-sm text-muted">
            {t('accountProfile.loading')}
          </p>
        )}
        {user && hasProfileError && (
          <p role="alert" className="text-sm text-red-700">
            {t('accountProfile.loadError')}
          </p>
        )}
        {user && hasAvatarError && (
          <p role="status" className="text-sm text-muted">
            {t('profile.avatarLoadError')}
          </p>
        )}
        {user && !isLoading && !hasProfileError && !hasAdditionalDetails && (
          <p className="text-sm text-muted">
            {t('accountProfile.unavailable')}
          </p>
        )}
        {fields.length > 0 && (
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key} className="min-w-0">
                <dt className="text-sm text-muted">{field.label}</dt>
                <dd className="wrap-break-word font-medium">{field.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {profile?.objective && (
          <dl className="space-y-1 border-t border-line pt-4">
            <dt className="text-sm text-muted">
              {t('accountProfile.objective')}
            </dt>
            <dd className="wrap-break-word whitespace-pre-wrap text-lg leading-relaxed">
              {profile.objective}
            </dd>
          </dl>
        )}
      </div>
    </div>
  )
}
