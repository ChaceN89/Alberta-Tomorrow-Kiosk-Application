/**
  File: ProfileDetailsStep.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Preview profile details that vary by account type.

  Usage:
  - Third step of the local profile-registration preview.

  Notes:
  - Directory lookups are read-only; profile-image upload is not connected.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import {
  REGISTRATION_VALIDATION_ERROR_ID,
  type RegistrationDraft,
  type RegistrationFieldChange,
} from '../types'
import { ProfileDetailsFields } from './ProfileDetailsFields'

type ProfileDetailsStepProps = {
  draft: RegistrationDraft
  onChange: RegistrationFieldChange
  validationAnchorId: string | null
}

export function ProfileDetailsStep({
  draft,
  onChange,
  validationAnchorId,
}: ProfileDetailsStepProps) {
  const { t } = useTranslation('account')

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2>{t('register.profileTitle')}</h2>
        <p className="text-sm text-muted">{t('register.profileDescription')}</p>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-line bg-canvas p-4">
        <img
          src="/default-avatar.png"
          alt={t('register.profilePictureAlt')}
          className="size-16 rounded-full border border-line object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{t('register.profilePicture')}</p>
          <p className="text-sm text-muted">
            {t('register.profilePictureDescription')}
          </p>
        </div>
        <button type="button" className="button-secondary" disabled>
          {t('register.profilePictureUnavailable')}
        </button>
      </div>

      <ProfileDetailsFields
        draft={draft}
        onChange={onChange}
        validationAnchorId={validationAnchorId}
      />

      <div className="space-y-2">
        <label htmlFor="register-objective" className="font-medium">
          {t('register.objective')}
        </label>
        <textarea
          id="register-objective"
          name="objective"
          value={draft.objective}
          onChange={(event) => onChange('objective', event.target.value)}
          minLength={25}
          required
          aria-describedby={[
            'register-objective-hint',
            validationAnchorId === 'register-objective'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : null,
          ]
            .filter(Boolean)
            .join(' ')}
          aria-invalid={
            validationAnchorId === 'register-objective' ? true : undefined
          }
          data-tooltip-anchor="register-objective"
          data-required-message={t('register.validation.objectiveRequired')}
          data-invalid-message={t('register.validation.objectiveInvalid')}
          className="min-h-32 w-full resize-y rounded-lg border border-line bg-surface p-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        />
        <p id="register-objective-hint" className="text-sm text-muted">
          {t('register.objectiveHint')}
        </p>
      </div>
    </div>
  )
}
