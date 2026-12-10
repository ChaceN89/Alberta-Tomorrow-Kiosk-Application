/**
  File: RegistrationField.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Provide a consistent labeled input for the registration preview.

  Usage:
  - Used by the account credentials and profile detail steps.

  Notes:
  - Validation attributes are checked by the preview wizard before advancing.
 */
import type { HTMLInputTypeAttribute } from 'react'

type RegistrationFieldProps = {
  id: string
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: HTMLInputTypeAttribute
  autoComplete?: string
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: string
  hint?: string
  requiredMessage?: string
  invalidMessage?: string
  errorId?: string
  className?: string
}

export function RegistrationField({
  id,
  name,
  label,
  value,
  onChange,
  type = 'text',
  autoComplete = 'off',
  required,
  minLength,
  maxLength,
  pattern,
  hint,
  requiredMessage,
  invalidMessage,
  errorId,
  className = '',
}: RegistrationFieldProps) {
  const describedBy = [hint ? `${id}-hint` : null, errorId]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        pattern={pattern}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={describedBy || undefined}
        aria-invalid={errorId ? true : undefined}
        data-tooltip-anchor={id}
        data-required-message={requiredMessage}
        data-invalid-message={invalidMessage}
        className="min-h-12 w-full rounded-lg border border-line bg-surface px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      />
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  )
}
