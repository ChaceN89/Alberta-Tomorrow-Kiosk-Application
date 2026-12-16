/**
  File: AccountCredentialsStep.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Preview the name, username, email, and password registration fields.

  Usage:
  - Second step of the local-only registration preview.

  Notes:
  - Credentials are held only in component state and are never submitted.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { PasswordField } from '@/components/account/PasswordField'
import { RegistrationField } from '../RegistrationField'
import {
  REGISTRATION_VALIDATION_ERROR_ID,
  type RegistrationDraft,
  type RegistrationFieldChange,
} from '../types'

type AccountCredentialsStepProps = {
  draft: RegistrationDraft
  onChange: RegistrationFieldChange
  validationAnchorId: string | null
}

const USERNAME_PATTERN = '[A-Za-z0-9_@.\\x2D]+'
const PASSWORD_PATTERN = '(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}'

export function AccountCredentialsStep({
  draft,
  onChange,
  validationAnchorId,
}: AccountCredentialsStepProps) {
  const { t } = useTranslation('account')

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2>{t('register.credentialsTitle')}</h2>
        <p className="text-sm text-muted">
          {t('register.credentialsDescription')}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <RegistrationField
          id="register-first-name"
          name="firstName"
          label={t('register.firstName')}
          value={draft.firstName}
          onChange={(value) => onChange('firstName', value)}
          requiredMessage={t('register.validation.requiredField', {
            field: t('register.firstName'),
          })}
          errorId={
            validationAnchorId === 'register-first-name'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : undefined
          }
          required
        />
        <RegistrationField
          id="register-last-name"
          name="lastName"
          label={t('register.lastName')}
          value={draft.lastName}
          onChange={(value) => onChange('lastName', value)}
          requiredMessage={t('register.validation.requiredField', {
            field: t('register.lastName'),
          })}
          errorId={
            validationAnchorId === 'register-last-name'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : undefined
          }
          required
        />
        <RegistrationField
          id="register-username"
          name="username"
          label={t('register.username')}
          className="sm:col-span-2"
          value={draft.username}
          onChange={(value) => onChange('username', value)}
          minLength={6}
          pattern={USERNAME_PATTERN}
          hint={t('register.usernameHint')}
          requiredMessage={t('register.validation.requiredField', {
            field: t('register.username'),
          })}
          invalidMessage={t('register.validation.usernameInvalid')}
          errorId={
            validationAnchorId === 'register-username'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : undefined
          }
          required
        />
        <RegistrationField
          id="register-email"
          name="email"
          label={t('register.email')}
          type="email"
          value={draft.email}
          onChange={(value) => onChange('email', value)}
          requiredMessage={t('register.validation.requiredField', {
            field: t('register.email'),
          })}
          invalidMessage={t('register.validation.emailInvalid')}
          errorId={
            validationAnchorId === 'register-email'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : undefined
          }
          required
        />
        <RegistrationField
          id="register-confirm-email"
          name="confirmEmail"
          label={t('register.confirmEmail')}
          type="email"
          value={draft.confirmEmail}
          onChange={(value) => onChange('confirmEmail', value)}
          requiredMessage={t('register.validation.requiredField', {
            field: t('register.confirmEmail'),
          })}
          invalidMessage={t('register.validation.emailInvalid')}
          errorId={
            validationAnchorId === 'register-confirm-email'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : undefined
          }
          required
        />
        <PasswordField
          id="register-password"
          name="password"
          label={t('register.password')}
          value={draft.password}
          onChange={(value) => onChange('password', value)}
          autoComplete="new-password"
          minLength={8}
          pattern={PASSWORD_PATTERN}
          hint={t('register.passwordHint')}
          tooltipAnchorId="register-password"
          requiredMessage={t('register.validation.requiredField', {
            field: t('register.password'),
          })}
          invalidMessage={t('register.validation.passwordInvalid')}
          errorId={
            validationAnchorId === 'register-password'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : undefined
          }
          required
        />
        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label={t('register.confirmPassword')}
          value={draft.confirmPassword}
          onChange={(value) => onChange('confirmPassword', value)}
          autoComplete="new-password"
          tooltipAnchorId="register-confirm-password"
          requiredMessage={t('register.validation.requiredField', {
            field: t('register.confirmPassword'),
          })}
          errorId={
            validationAnchorId === 'register-confirm-password'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : undefined
          }
          required
        />
      </div>
    </div>
  )
}
