/**
  File: RegistrationWizard.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Coordinate the local-only, multi-step account registration preview.

  Usage:
  - Rendered by RegisterPage.

  Notes:
  - Profile details are never submitted; school teacher lookups are read-only.
 */

// React
import { useState, type FormEvent } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { AnchoredCallout } from '@/components/overlays/AnchoredCallout'
import { AccountCredentialsStep } from './steps/AccountCredentialsStep'
import { AccountTypeStep } from './steps/AccountTypeStep'
import { ProfileDetailsStep } from './steps/ProfileDetailsStep'
import { RegistrationReviewStep } from './steps/RegistrationReviewStep'
import { RegistrationStepProgress } from './RegistrationStepProgress'
import {
  createEmptyRegistrationDraft,
  REGISTRATION_VALIDATION_ERROR_ID,
  REGISTRATION_STEPS,
  type RegistrationFieldChange,
  type RegistrationStepId,
} from './types'

type RegistrationValidationError = {
  anchorId: string
  message: string
}

export function RegistrationWizard() {
  const { t } = useTranslation('account')
  const [draft, setDraft] = useState(createEmptyRegistrationDraft)
  const [currentStep, setCurrentStep] =
    useState<RegistrationStepId>('accountType')
  const [validationError, setValidationError] =
    useState<RegistrationValidationError | null>(null)
  const currentIndex = REGISTRATION_STEPS.indexOf(currentStep)
  const isReviewStep = currentStep === 'review'

  const updateField: RegistrationFieldChange = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }))
    setValidationError(null)
  }

  const goBack = () => {
    setValidationError(null)
    const previousStep = REGISTRATION_STEPS[currentIndex - 1]
    if (previousStep) setCurrentStep(previousStep)
  }

  const advanceStep = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      const invalidField = form.querySelector<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >('input:invalid, select:invalid, textarea:invalid')
      if (invalidField) {
        const anchorId = invalidField.dataset.tooltipAnchor || invalidField.id
        if (!anchorId) {
          console.error(
            'Invalid registration control is missing a tooltip anchor.',
            invalidField,
          )
          return
        }

        setValidationError({
          anchorId,
          message:
            (invalidField.validity.valueMissing
              ? invalidField.dataset.requiredMessage
              : invalidField.dataset.invalidMessage) ||
            t('register.validation.invalidField'),
        })
        invalidField.focus()
      }
      return
    }

    if (currentStep === 'credentials') {
      if (
        draft.email.trim().toLowerCase() !==
        draft.confirmEmail.trim().toLowerCase()
      ) {
        setValidationError({
          anchorId: 'register-confirm-email',
          message: t('register.validation.emailMismatch'),
        })
        form.querySelector<HTMLInputElement>('#register-confirm-email')?.focus()
        return
      }
      if (draft.password !== draft.confirmPassword) {
        setValidationError({
          anchorId: 'register-confirm-password',
          message: t('register.validation.passwordMismatch'),
        })
        form
          .querySelector<HTMLInputElement>('#register-confirm-password')
          ?.focus()
        return
      }
    }

    setValidationError(null)
    const nextStep = REGISTRATION_STEPS[currentIndex + 1]
    if (nextStep) setCurrentStep(nextStep)
  }

  return (
    <section className="panel space-y-6">
      <RegistrationStepProgress currentStep={currentStep} />
      <form noValidate autoComplete="off" onSubmit={advanceStep}>
        {currentStep === 'accountType' && (
          <AccountTypeStep
            accountType={draft.accountType}
            onChange={updateField}
            validationAnchorId={validationError?.anchorId ?? null}
          />
        )}
        {currentStep === 'credentials' && (
          <AccountCredentialsStep
            draft={draft}
            onChange={updateField}
            validationAnchorId={validationError?.anchorId ?? null}
          />
        )}
        {currentStep === 'profile' && (
          <ProfileDetailsStep
            draft={draft}
            onChange={updateField}
            validationAnchorId={validationError?.anchorId ?? null}
          />
        )}
        {currentStep === 'review' && <RegistrationReviewStep draft={draft} />}

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-between">
          <button
            type="button"
            className="button-secondary"
            onClick={goBack}
            disabled={currentIndex === 0}
          >
            {t('register.back')}
          </button>
          {isReviewStep ? (
            <button type="button" className="button" disabled>
              {t('register.registerUnavailable')}
            </button>
          ) : (
            <button type="submit" className="button">
              {t('register.next')}
            </button>
          )}
        </div>
      </form>
      {validationError && (
        <AnchoredCallout
          anchorId={validationError.anchorId}
          id={REGISTRATION_VALIDATION_ERROR_ID}
          message={validationError.message}
        />
      )}
    </section>
  )
}
