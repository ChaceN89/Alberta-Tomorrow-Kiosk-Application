/**
  File: RegistrationAutocompleteField.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Provide an accessible text field with filtered registration suggestions.

  Usage:
  - Used for school and teacher lookup in the registration preview.

  Notes:
  - Non-empty values can be required to match a selectable option.
 */
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'

export type RegistrationAutocompleteOption = {
  value: string
  label: string
}

type RegistrationAutocompleteFieldProps = {
  id: string
  name: string
  label: string
  value: string
  options: readonly RegistrationAutocompleteOption[]
  onChange: (value: string) => void
  onSelect: (option: RegistrationAutocompleteOption) => void
  placeholder: string
  noOptionsText: string
  requiredMessage?: string
  invalidMessage: string
  hint?: string
  errorId?: string
  disabled?: boolean
  required?: boolean
  isSelectionValid: boolean
}

function normalizeSearch(value: string) {
  return value.toLocaleLowerCase().replace(/[\s.]/g, '')
}

export function RegistrationAutocompleteField({
  id,
  name,
  label,
  value,
  options,
  onChange,
  onSelect,
  placeholder,
  noOptionsText,
  requiredMessage,
  invalidMessage,
  hint,
  errorId,
  disabled = false,
  required = false,
  isSelectionValid,
}: RegistrationAutocompleteFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [showAllOnFocus, setShowAllOnFocus] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const normalizedQuery = normalizeSearch(value)
  const matchingOptions = useMemo(() => {
    const query = showAllOnFocus ? '' : normalizedQuery

    return options.filter((option) =>
      normalizeSearch(option.label).includes(query),
    )
  }, [normalizedQuery, options, showAllOnFocus])
  const showOptions = isOpen && matchingOptions.length > 0
  const showNoOptions = isOpen && matchingOptions.length === 0
  const listboxId = `${id}-suggestions`
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  useEffect(() => {
    inputRef.current?.setCustomValidity(
      !disabled && value.length > 0 && !isSelectionValid ? invalidMessage : '',
    )
  }, [disabled, invalidMessage, isSelectionValid, value])

  const selectOption = (option: RegistrationAutocompleteOption) => {
    onSelect(option)
    setIsOpen(false)
    setShowAllOnFocus(false)
    setActiveIndex(-1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && matchingOptions.length > 0) {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex((current) =>
        current < 0 ? 0 : (current + 1) % matchingOptions.length,
      )
    } else if (event.key === 'ArrowUp' && matchingOptions.length > 0) {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex((current) =>
        current < 0
          ? matchingOptions.length - 1
          : (current - 1 + matchingOptions.length) % matchingOptions.length,
      )
    } else if (event.key === 'Enter' && isOpen && matchingOptions.length > 0) {
      event.preventDefault()
      const option = matchingOptions[Math.max(activeIndex, 0)]
      if (option) selectOption(option)
    } else if (event.key === 'Escape') {
      setIsOpen(false)
      setShowAllOnFocus(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={showOptions}
          aria-controls={showOptions ? listboxId : undefined}
          aria-activedescendant={
            showOptions && activeIndex >= 0
              ? `${listboxId}-${activeIndex}`
              : undefined
          }
          aria-describedby={describedBy}
          aria-invalid={errorId ? true : undefined}
          autoComplete="off"
          required={required}
          disabled={disabled}
          value={value}
          placeholder={placeholder}
          data-tooltip-anchor={id}
          data-required-message={requiredMessage}
          data-invalid-message={invalidMessage}
          onChange={(event) => {
            onChange(event.target.value)
            setIsOpen(true)
            setShowAllOnFocus(false)
            setActiveIndex(-1)
          }}
          onFocus={() => {
            setIsOpen(true)
            setShowAllOnFocus(true)
            setActiveIndex(-1)
          }}
          onBlur={() => {
            setIsOpen(false)
            setShowAllOnFocus(false)
          }}
          onKeyDown={handleKeyDown}
          className="min-h-12 w-full rounded-lg border border-line bg-surface px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-canvas disabled:text-muted"
        />
        {showOptions && (
          <ul
            id={listboxId}
            role="listbox"
            className="absolute left-0 top-full z-(--z-content-popover) mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-line bg-surface py-1 shadow-lg"
          >
            {matchingOptions.map((option, index) => (
              <li
                id={`${listboxId}-${index}`}
                key={`${option.value}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                className={`cursor-pointer px-3 py-2 ${
                  index === activeIndex ? 'bg-canvas' : ''
                }`}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => selectOption(option)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
        {showNoOptions && (
          <p
            role="status"
            className="absolute left-0 top-full z-(--z-content-popover) mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-muted shadow-lg"
          >
            {noOptionsText}
          </p>
        )}
      </div>
      {hint && (
        <p id={hintId} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  )
}
