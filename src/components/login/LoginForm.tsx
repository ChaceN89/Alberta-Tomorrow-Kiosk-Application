/**
  File: LoginForm.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Collect credentials and handle the shared Alberta Tomorrow login flow.

  Usage:
  - Rendered by LoginPage when no account is signed in.

  Notes:
  - Password visibility and authentication errors are managed by this form.
 */
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/auth/useAuth'
import { PasswordField } from '@/components/account/PasswordField'

export function LoginForm() {
  const { t } = useTranslation('account')
  const { signIn } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = await signIn(username.trim(), password)
      if (!result.isSignedIn) {
        setError(
          result.nextStep.signInStep === 'CONFIRM_SIGN_UP'
            ? t('login.confirmAccount')
            : t('login.additionalStep'),
        )
      }
    } catch (signInError) {
      const errorName =
        signInError instanceof Error ? signInError.name : 'UnknownError'
      console.error('Failed to log in to Alberta Tomorrow.', signInError)

      if (errorName === 'UserNotConfirmedException') {
        setError(t('login.confirmAccount'))
      } else if (
        errorName === 'NotAuthorizedException' ||
        errorName === 'UserNotFoundException'
      ) {
        setError(t('login.invalidCredentials'))
      } else {
        setError(t('login.error'))
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div className="space-y-2 text-center">
        <h1>{t('login.title')}</h1>
        <p className="text-muted">{t('login.description')}</p>
      </div>
      <form
        className="space-y-4"
        onSubmit={(event) => void handleSubmit(event)}
      >
        <div className="space-y-2">
          <label htmlFor="login-username" className="font-medium">
            {t('login.usernameLabel')}
          </label>
          <input
            id="login-username"
            name="username"
            type="text"
            autoComplete="username"
            required
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="min-h-12 w-full rounded-lg border border-line bg-surface px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          />
        </div>
        <PasswordField
          id="login-password"
          name="password"
          label={t('login.passwordLabel')}
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          required
        />
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button type="submit" className="button w-full" disabled={isSubmitting}>
          {isSubmitting ? t('login.submitting') : t('login.submit')}
        </button>
      </form>
    </>
  )
}
