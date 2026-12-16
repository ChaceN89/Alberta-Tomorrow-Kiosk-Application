/**
  File: PasswordField.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Render a localized password input with a visibility toggle.

  Usage:
  - Shared by login and registration forms.

  Notes:
  - Password values remain controlled by the parent form.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { Icon } from '@/components/icons/Icon'

type PasswordFieldProps = {
  id: string
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  autoComplete: string
  required?: boolean
  minLength?: number
  pattern?: string
  hint?: string
  requiredMessage?: string
  invalidMessage?: string
  errorId?: string
  tooltipAnchorId?: string
  className?: string
}

export function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  autoComplete,
  required,
  minLength,
  pattern,
  hint,
  requiredMessage,
  invalidMessage,
  errorId,
  tooltipAnchorId,
  className = '',
}: PasswordFieldProps) {
  const { t } = useTranslation('account')
  const [isVisible, setIsVisible] = useState(false)
  const describedBy = [hint ? `${id}-hint` : null, errorId]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={isVisible ? 'text' : 'password'}
          autoComplete={autoComplete}
          required={required}
          minLength={minLength}
          pattern={pattern}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={describedBy || undefined}
          aria-invalid={errorId ? true : undefined}
          data-tooltip-anchor={tooltipAnchorId}
          data-required-message={requiredMessage}
          data-invalid-message={invalidMessage}
          className="min-h-12 w-full rounded-lg border border-line bg-surface px-3 pr-12 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        />
        <button
          type="button"
          className="absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-md text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          aria-label={t(
            isVisible ? 'passwordField.hide' : 'passwordField.show',
          )}
          aria-pressed={isVisible}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          <Icon className="size-5">
            {isVisible ? (
              <>
                <path d="M10.6 5.2A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a15.8 15.8 0 0 1-3 3.8" />
                <path d="M6.6 6.6C3.7 8.5 2 12 2 12s3.6 7 10 7c1.4 0 2.7-.3 3.8-.8" />
                <path d="m3 3 18 18" />
                <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
              </>
            ) : (
              <>
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </Icon>
        </button>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  )
}
