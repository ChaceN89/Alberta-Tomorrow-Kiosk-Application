/**
  File: AccountTypeStep.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Let the learner choose the account type used by the shared profile.

  Usage:
  - First step of the local-only registration preview.

  Notes:
  - Profile details change based on this selection in the next step.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { GeneralPublicAccountIcon } from '@/components/icons/account-type-icons/GeneralPublicAccountIcon'
import { StudentAccountIcon } from '@/components/icons/account-type-icons/StudentAccountIcon'
import { TeacherAccountIcon } from '@/components/icons/account-type-icons/TeacherAccountIcon'
import {
  REGISTRATION_VALIDATION_ERROR_ID,
  type RegistrationAccountType,
  type RegistrationFieldChange,
} from '../types'

type AccountTypeStepProps = {
  accountType: RegistrationAccountType | null
  onChange: RegistrationFieldChange
  validationAnchorId: string | null
}

const accountTypes = [
  {
    value: 'student',
    label: 'register.accountTypes.student',
    description: 'register.accountTypes.studentDescription',
    Icon: StudentAccountIcon,
  },
  {
    value: 'teacher',
    label: 'register.accountTypes.teacher',
    description: 'register.accountTypes.teacherDescription',
    Icon: TeacherAccountIcon,
  },
  {
    value: 'generalPublic',
    label: 'register.accountTypes.generalPublic',
    description: 'register.accountTypes.generalPublicDescription',
    Icon: GeneralPublicAccountIcon,
  },
] as const

export function AccountTypeStep({
  accountType,
  onChange,
  validationAnchorId,
}: AccountTypeStepProps) {
  const { t } = useTranslation('account')

  return (
    <fieldset className="space-y-4">
      <legend className="text-xl font-semibold">
        {t('register.accountTypeTitle')}
      </legend>
      <p className="text-sm text-muted">
        {t('register.accountTypeDescription')}
      </p>
      <div
        id="register-account-type-options"
        className="grid gap-3 md:grid-cols-3"
      >
        {accountTypes.map((option) => (
          <label
            key={option.value}
            className={`flex min-h-40 cursor-pointer flex-col gap-3 rounded-xl border p-4 transition-colors ${
              accountType === option.value
                ? 'border-pine bg-canvas'
                : 'border-line hover:bg-canvas'
            }`}
          >
            <span className="flex items-center gap-3">
              <input
                id={`register-account-type-${option.value}`}
                type="radio"
                name="accountType"
                value={option.value}
                checked={accountType === option.value}
                required
                onChange={() => onChange('accountType', option.value)}
                aria-describedby={
                  validationAnchorId === 'register-account-type-options'
                    ? REGISTRATION_VALIDATION_ERROR_ID
                    : undefined
                }
                aria-invalid={
                  validationAnchorId === 'register-account-type-options'
                    ? true
                    : undefined
                }
                data-tooltip-anchor="register-account-type-options"
                data-required-message={t(
                  'register.validation.accountTypeRequired',
                )}
                className="size-5 shrink-0 accent-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              />
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-pine">
                <option.Icon className="size-7" />
              </span>
              <span className="font-semibold">{t(option.label)}</span>
            </span>
            <span className="text-sm text-muted">{t(option.description)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
