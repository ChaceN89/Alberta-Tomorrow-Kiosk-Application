/**
  File: ProfileDetailsFields.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render account-type-specific profile fields and their lookup feedback.

  Usage:
  - Rendered by the registration profile details step.

  Notes:
  - School and teacher suggestion state is owned by useRegistrationSchoolLookup.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import {
  RegistrationAutocompleteField,
  type RegistrationAutocompleteOption,
} from '../RegistrationAutocompleteField'
import { RegistrationField } from '../RegistrationField'
import {
  CURRICULUM_OPTIONS,
  REGISTRATION_VALIDATION_ERROR_ID,
  type RegistrationDraft,
  type RegistrationFieldChange,
} from '../types'
import { useRegistrationSchoolLookup } from '../hooks/useRegistrationSchoolLookup'

type ProfileDetailsFieldsProps = {
  draft: RegistrationDraft
  onChange: RegistrationFieldChange
  validationAnchorId: string | null
}

const gradeOptions = [
  'K',
  ...Array.from({ length: 12 }, (_, index) => `${index + 1}`),
  'Post-Secondary',
]
const POSTAL_CODE_PATTERN = '[A-Za-z][0-9][A-Za-z] ?[0-9][A-Za-z][0-9]'

export function ProfileDetailsFields({
  draft,
  onChange,
  validationAnchorId,
}: ProfileDetailsFieldsProps) {
  const { t } = useTranslation('account')
  const isSchoolAccount =
    draft.accountType === 'student' || draft.accountType === 'teacher'
  const isStudent = draft.accountType === 'student'
  const {
    schoolOptions,
    schoolCatalogStatus,
    hasSelectedSchool,
    teachers,
    teacherLookupStatus,
    retrySchoolCatalog,
    retryTeacherLookup,
  } = useRegistrationSchoolLookup({
    isSchoolAccount,
    isStudent,
    school: draft.school,
  })
  const [teacherInput, setTeacherInput] = useState(() =>
    draft.teacher ? `${draft.teacher.name} (${draft.teacher.username})` : '',
  )
  const teacherOptions = teachers.map((teacher) => ({
    value: teacher.username,
    label: `${teacher.name} (${teacher.username})`,
  }))
  const isTeacherSelectionValid =
    !teacherInput ||
    (draft.teacher !== null &&
      teacherInput === `${draft.teacher.name} (${draft.teacher.username})`)

  const updateSchool = (school: string) => {
    if (school === draft.school) return
    onChange('school', school)
    onChange('teacher', null)
    setTeacherInput('')
  }

  const updateTeacherInput = (value: string) => {
    setTeacherInput(value)
    if (draft.teacher) onChange('teacher', null)
  }

  const selectTeacher = (option: RegistrationAutocompleteOption) => {
    const teacher = teachers.find((item) => item.username === option.value)
    if (!teacher) {
      console.error('Selected registration teacher is no longer available.')
      return
    }

    setTeacherInput(option.label)
    onChange('teacher', teacher)
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {isSchoolAccount && (
          <RegistrationAutocompleteField
            id="register-school"
            name="school"
            label={t('register.school')}
            value={draft.school}
            options={schoolOptions}
            onChange={updateSchool}
            onSelect={(option) => updateSchool(option.value)}
            placeholder={t('register.schoolPlaceholder')}
            noOptionsText={t(
              schoolCatalogStatus === 'loading'
                ? 'register.schoolCatalogLoading'
                : schoolCatalogStatus === 'error'
                  ? 'register.schoolCatalogFailed'
                  : 'register.schoolNoMatches',
            )}
            isSelectionValid={hasSelectedSchool}
            required
            requiredMessage={t('register.validation.requiredField', {
              field: t('register.school'),
            })}
            invalidMessage={t('register.validation.schoolSelectionInvalid')}
            errorId={
              validationAnchorId === 'register-school'
                ? REGISTRATION_VALIDATION_ERROR_ID
                : undefined
            }
          />
        )}
        {isSchoolAccount && (
          <div className="space-y-2">
            <label htmlFor="register-grade" className="font-medium">
              {t('register.grade')}
            </label>
            <select
              id="register-grade"
              name="grade"
              value={draft.grade}
              onChange={(event) => onChange('grade', event.target.value)}
              required
              aria-describedby={
                validationAnchorId === 'register-grade'
                  ? REGISTRATION_VALIDATION_ERROR_ID
                  : undefined
              }
              aria-invalid={
                validationAnchorId === 'register-grade' ? true : undefined
              }
              data-tooltip-anchor="register-grade"
              data-required-message={t('register.validation.gradeRequired')}
              className="form-control"
            >
              <option value="">{t('register.selectGrade')}</option>
              {gradeOptions.map((grade) => (
                <option key={grade} value={grade}>
                  {grade === 'K'
                    ? t('register.kindergarten')
                    : grade === 'Post-Secondary'
                      ? t('register.postSecondary')
                      : grade}
                </option>
              ))}
            </select>
          </div>
        )}
        {isStudent && (
          <RegistrationAutocompleteField
            id="register-teacher"
            name="teacher"
            label={t('register.teacher')}
            value={teacherInput}
            options={teacherOptions}
            onChange={updateTeacherInput}
            onSelect={selectTeacher}
            placeholder={
              hasSelectedSchool
                ? t('register.teacherPlaceholder')
                : t('register.teacherSelectSchoolFirst')
            }
            noOptionsText={
              teacherLookupStatus === 'loading'
                ? t('register.teacherLookupLoading')
                : t('register.teacherNoMatches')
            }
            invalidMessage={t('register.validation.teacherSelectionInvalid')}
            hint={t('register.teacherHint')}
            disabled={!hasSelectedSchool}
            isSelectionValid={isTeacherSelectionValid}
          />
        )}
        {draft.accountType === 'teacher' && (
          <div className="space-y-2">
            <label htmlFor="register-curriculum" className="font-medium">
              {t('register.curriculum')}
            </label>
            <select
              id="register-curriculum"
              name="curriculum"
              value={draft.curriculum}
              onChange={(event) => onChange('curriculum', event.target.value)}
              required
              aria-describedby={
                validationAnchorId === 'register-curriculum'
                  ? REGISTRATION_VALIDATION_ERROR_ID
                  : undefined
              }
              aria-invalid={
                validationAnchorId === 'register-curriculum' ? true : undefined
              }
              data-tooltip-anchor="register-curriculum"
              data-required-message={t(
                'register.validation.curriculumRequired',
              )}
              className="form-control"
            >
              <option value="">{t('register.selectCurriculum')}</option>
              {CURRICULUM_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.labelKey)}
                </option>
              ))}
            </select>
          </div>
        )}
        {draft.accountType === 'generalPublic' && (
          <RegistrationField
            id="register-postal-code"
            name="postalCode"
            label={t('register.postalCode')}
            value={draft.postalCode}
            onChange={(value) => onChange('postalCode', value)}
            pattern={POSTAL_CODE_PATTERN}
            maxLength={7}
            hint={t('register.postalCodeHint')}
            requiredMessage={t('register.validation.requiredField', {
              field: t('register.postalCode'),
            })}
            invalidMessage={t('register.validation.postalCodeInvalid')}
            errorId={
              validationAnchorId === 'register-postal-code'
                ? REGISTRATION_VALIDATION_ERROR_ID
                : undefined
            }
            required
          />
        )}
      </div>

      {isStudent && hasSelectedSchool && (
        <>
          {teacherLookupStatus === 'loading' && (
            <p role="status" className="text-sm text-muted">
              {t('register.teacherLookupLoading')}
            </p>
          )}
          {teacherLookupStatus === 'ready' && teachers.length === 0 && (
            <p role="status" className="text-sm text-muted">
              {t('register.teacherLookupEmpty')}
            </p>
          )}
          {teacherLookupStatus === 'error' && (
            <div role="alert" className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-muted">
                {t('register.teacherLookupFailed')}
              </p>
              <button
                type="button"
                className="button-secondary min-h-9 px-3 py-1 text-sm"
                onClick={retryTeacherLookup}
              >
                {t('register.retryTeacherLookup')}
              </button>
            </div>
          )}
        </>
      )}
      {schoolCatalogStatus === 'error' && (
        <div role="alert" className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-muted">
            {t('register.schoolCatalogFailed')}
          </p>
          <button
            type="button"
            className="button-secondary min-h-9 px-3 py-1 text-sm"
            onClick={retrySchoolCatalog}
          >
            {t('register.retrySchoolCatalog')}
          </button>
        </div>
      )}
    </>
  )
}
