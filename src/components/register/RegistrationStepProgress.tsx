/**
  File: RegistrationStepProgress.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Show the learner's current position in the registration preview.

  Usage:
  - Rendered above the active registration step.

  Notes:
  - Steps are informational and cannot be skipped.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { REGISTRATION_STEPS, type RegistrationStepId } from './types'

type RegistrationStepProgressProps = {
  currentStep: RegistrationStepId
}

export function RegistrationStepProgress({
  currentStep,
}: RegistrationStepProgressProps) {
  const { t } = useTranslation('account')
  const currentIndex = REGISTRATION_STEPS.indexOf(currentStep)
  const steps = [
    { id: 'accountType', label: t('register.steps.accountType') },
    { id: 'credentials', label: t('register.steps.credentials') },
    { id: 'profile', label: t('register.steps.profile') },
    { id: 'review', label: t('register.steps.review') },
  ] as const

  return (
    <nav aria-label={t('register.progressLabel')}>
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {steps.map((step, index) => {
          const isCurrent = step.id === currentStep
          const isComplete = index < currentIndex
          const stepStyle = isCurrent
            ? 'border-pine bg-pine text-white ring-4 ring-pine/20'
            : isComplete
              ? 'border-pine bg-canvas text-pine'
              : 'border-line bg-surface text-muted'

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex min-w-0 items-center gap-2"
            >
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full border text-sm font-bold transition-colors ${stepStyle}`}
              >
                {index + 1}
              </span>
              <span
                className={`text-sm ${isCurrent ? 'font-bold text-ink' : 'text-muted'}`}
              >
                {step.label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
