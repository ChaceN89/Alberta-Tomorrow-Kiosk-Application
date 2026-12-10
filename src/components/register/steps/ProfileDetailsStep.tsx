/**
  File: ProfileDetailsStep.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Preview profile details that vary by account type.

  Usage:
  - Third step of the local profile-registration preview.

  Notes:
  - Directory lookups are read-only; profile-image upload is not connected.
 */
import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useState } from 'react'
import { fetchRegistrationTeachers } from '@/auth/teacherDirectoryService'
import { RegistrationField } from '../RegistrationField'
import {
  RegistrationAutocompleteField,
  type RegistrationAutocompleteOption,
} from '../RegistrationAutocompleteField'
import {
  CURRICULUM_OPTIONS,
  REGISTRATION_VALIDATION_ERROR_ID,
  type RegistrationDraft,
  type RegistrationFieldChange,
  type RegistrationTeacher,
} from '../types'

type ProfileDetailsStepProps = {
  draft: RegistrationDraft
  onChange: RegistrationFieldChange
  validationAnchorId: string | null
}

type TeacherLookupResult = {
  school: string
  attempt: number
  status: 'ready' | 'error'
  teachers: RegistrationTeacher[]
}

const gradeOptions = [
  'K',
  ...Array.from({ length: 12 }, (_, index) => `${index + 1}`),
  'Post-Secondary',
]
const POSTAL_CODE_PATTERN = '[A-Za-z][0-9][A-Za-z] ?[0-9][A-Za-z][0-9]'

export function ProfileDetailsStep({
  draft,
  onChange,
  validationAnchorId,
}: ProfileDetailsStepProps) {
  const { t } = useTranslation('account')
  const isSchoolAccount =
    draft.accountType === 'student' || draft.accountType === 'teacher'
  const isStudent = draft.accountType === 'student'
  const [schoolOptions, setSchoolOptions] = useState<
    RegistrationAutocompleteOption[]
  >([])
  const [schoolCatalogStatus, setSchoolCatalogStatus] = useState<
    'loading' | 'ready' | 'error'
  >('loading')
  const [schoolCatalogAttempt, setSchoolCatalogAttempt] = useState(0)
  const schoolNames = useMemo(
    () => new Set(schoolOptions.map((option) => option.value)),
    [schoolOptions],
  )
  const hasSelectedSchool = schoolNames.has(draft.school)
  const [teacherInput, setTeacherInput] = useState(() =>
    draft.teacher ? `${draft.teacher.name} (${draft.teacher.username})` : '',
  )
  const [teacherLookupResult, setTeacherLookupResult] =
    useState<TeacherLookupResult | null>(null)
  const [teacherLookupAttempt, setTeacherLookupAttempt] = useState(0)
  const currentTeacherLookup =
    isStudent &&
    hasSelectedSchool &&
    teacherLookupResult?.school === draft.school &&
    teacherLookupResult.attempt === teacherLookupAttempt
      ? teacherLookupResult
      : null
  const teacherLookupStatus =
    !isStudent || !hasSelectedSchool
      ? 'idle'
      : (currentTeacherLookup?.status ?? 'loading')
  const teachers =
    currentTeacherLookup?.status === 'ready'
      ? currentTeacherLookup.teachers
      : []
  const teacherOptions = teachers.map((teacher) => ({
    value: teacher.username,
    label: `${teacher.name} (${teacher.username})`,
  }))
  const isTeacherSelectionValid =
    !teacherInput ||
    (draft.teacher !== null &&
      teacherInput === `${draft.teacher.name} (${draft.teacher.username})`)

  useEffect(() => {
    if (!isSchoolAccount) return

    let isCurrentRequest = true
    import('../data/albertaSchoolOptions')
      .then(({ ALBERTA_SCHOOL_OPTIONS }) => {
        if (!isCurrentRequest) return
        setSchoolOptions(
          [...new Set(ALBERTA_SCHOOL_OPTIONS)].map((school) => ({
            value: school,
            label: school,
          })),
        )
        setSchoolCatalogStatus('ready')
      })
      .catch((error: unknown) => {
        if (!isCurrentRequest) return
        console.error('Failed to load registration school suggestions.', error)
        setSchoolCatalogStatus('error')
      })

    return () => {
      isCurrentRequest = false
    }
  }, [isSchoolAccount, schoolCatalogAttempt])

  useEffect(() => {
    if (!isStudent || !hasSelectedSchool) return

    let isCurrentRequest = true
    fetchRegistrationTeachers(draft.school)
      .then((schoolTeachers) => {
        if (!isCurrentRequest) return
        setTeacherLookupResult({
          school: draft.school,
          attempt: teacherLookupAttempt,
          status: 'ready',
          teachers: schoolTeachers,
        })
      })
      .catch((error: unknown) => {
        if (!isCurrentRequest) return
        console.error('Failed to load registration teacher suggestions.', error)
        setTeacherLookupResult({
          school: draft.school,
          attempt: teacherLookupAttempt,
          status: 'error',
          teachers: [],
        })
      })

    return () => {
      isCurrentRequest = false
    }
  }, [draft.school, hasSelectedSchool, isStudent, teacherLookupAttempt])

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
    <div className="space-y-5">
      <div className="space-y-1">
        <h2>{t('register.profileTitle')}</h2>
        <p className="text-sm text-muted">{t('register.profileDescription')}</p>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-line bg-canvas p-4">
        <img
          src="/default-avatar.png"
          alt={t('register.profilePictureAlt')}
          className="size-16 rounded-full border border-line object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{t('register.profilePicture')}</p>
          <p className="text-sm text-muted">
            {t('register.profilePictureDescription')}
          </p>
        </div>
        <button type="button" className="button-secondary" disabled>
          {t('register.profilePictureUnavailable')}
        </button>
      </div>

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
          <>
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
                className="min-h-12 w-full rounded-lg border border-line bg-surface px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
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
          </>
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
              className="min-h-12 w-full rounded-lg border border-line bg-surface px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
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
                onClick={() =>
                  setTeacherLookupAttempt((attempt) => attempt + 1)
                }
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
            onClick={() => {
              setSchoolCatalogStatus('loading')
              setSchoolCatalogAttempt((attempt) => attempt + 1)
            }}
          >
            {t('register.retrySchoolCatalog')}
          </button>
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="register-objective" className="font-medium">
          {t('register.objective')}
        </label>
        <textarea
          id="register-objective"
          name="objective"
          value={draft.objective}
          onChange={(event) => onChange('objective', event.target.value)}
          minLength={25}
          required
          aria-describedby={[
            'register-objective-hint',
            validationAnchorId === 'register-objective'
              ? REGISTRATION_VALIDATION_ERROR_ID
              : null,
          ]
            .filter(Boolean)
            .join(' ')}
          aria-invalid={
            validationAnchorId === 'register-objective' ? true : undefined
          }
          data-tooltip-anchor="register-objective"
          data-required-message={t('register.validation.objectiveRequired')}
          data-invalid-message={t('register.validation.objectiveInvalid')}
          className="min-h-32 w-full resize-y rounded-lg border border-line bg-surface p-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        />
        <p id="register-objective-hint" className="text-sm text-muted">
          {t('register.objectiveHint')}
        </p>
      </div>
    </div>
  )
}
