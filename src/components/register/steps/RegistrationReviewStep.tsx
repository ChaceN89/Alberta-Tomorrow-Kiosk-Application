/**
  File: RegistrationReviewStep.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Preview the profile information entered in earlier registration steps.

  Usage:
  - Final, non-submitting step of the registration preview.

  Notes:
  - Passwords and confirmation fields are never displayed.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CURRICULUM_OPTIONS, type RegistrationDraft } from '../types'

type RegistrationReviewStepProps = {
  draft: RegistrationDraft
}

export function RegistrationReviewStep({ draft }: RegistrationReviewStepProps) {
  const { t } = useTranslation('account')
  const accountTypeLabel =
    draft.accountType === 'student'
      ? t('register.accountTypes.student')
      : draft.accountType === 'teacher'
        ? t('register.accountTypes.teacher')
        : t('register.accountTypes.generalPublic')
  const curriculum = CURRICULUM_OPTIONS.find(
    (option) => option.value === draft.curriculum,
  )
  const details = [
    { label: t('register.accountType'), value: accountTypeLabel },
    { label: t('register.firstName'), value: draft.firstName },
    { label: t('register.lastName'), value: draft.lastName },
    { label: t('register.username'), value: draft.username },
    { label: t('register.email'), value: draft.email },
    { label: t('register.school'), value: draft.school },
    { label: t('register.grade'), value: draft.grade },
    {
      label: t('register.curriculum'),
      value: curriculum ? t(curriculum.labelKey) : draft.curriculum,
    },
    { label: t('register.teacher'), value: draft.teacher?.name },
    { label: t('register.postalCode'), value: draft.postalCode },
    { label: t('register.objective'), value: draft.objective },
  ].filter((detail) => detail.value)

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2>{t('register.reviewTitle')}</h2>
        <p className="text-sm text-muted">{t('register.reviewDescription')}</p>
      </div>
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {details.map((detail) => (
          <div key={detail.label} className="min-w-0">
            <dt className="text-sm text-muted">{detail.label}</dt>
            <dd className="wrap-break-word font-medium">{detail.value}</dd>
          </div>
        ))}
      </dl>
      <p className="rounded-lg border border-line bg-canvas p-4 text-sm text-muted">
        {t('register.reviewNotice')}
      </p>
    </div>
  )
}
