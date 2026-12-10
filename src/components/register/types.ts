/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Define the local-only registration preview state and step order.

  Usage:
  - Imported by the registration wizard and its step components.

  Notes:
  - The draft is held in React state and is never persisted or submitted.
 */
export type RegistrationAccountType = 'student' | 'teacher' | 'generalPublic'

export type RegistrationTeacher = {
  name: string
  username: string
}

export type RegistrationStepId =
  'accountType' | 'credentials' | 'profile' | 'review'

export type RegistrationDraft = {
  accountType: RegistrationAccountType | null
  firstName: string
  lastName: string
  username: string
  email: string
  confirmEmail: string
  password: string
  confirmPassword: string
  school: string
  grade: string
  curriculum: string
  teacher: RegistrationTeacher | null
  postalCode: string
  objective: string
}

export type RegistrationFieldChange = <K extends keyof RegistrationDraft>(
  field: K,
  value: RegistrationDraft[K],
) => void

export const REGISTRATION_STEPS: RegistrationStepId[] = [
  'accountType',
  'credentials',
  'profile',
  'review',
]

export const REGISTRATION_VALIDATION_ERROR_ID = 'registration-validation-error'

export const CURRICULUM_OPTIONS = [
  { value: 'Science', labelKey: 'register.curriculumOptions.science' },
  { value: 'Biology', labelKey: 'register.curriculumOptions.biology' },
  { value: 'Chemistry', labelKey: 'register.curriculumOptions.chemistry' },
  { value: 'Physics', labelKey: 'register.curriculumOptions.physics' },
  {
    value: 'Social Studies',
    labelKey: 'register.curriculumOptions.socialStudies',
  },
  {
    value: 'Outdoor and Environmental Education',
    labelKey: 'register.curriculumOptions.outdoorEducation',
  },
  { value: 'CTS', labelKey: 'register.curriculumOptions.cts' },
  {
    value: 'English/Language Arts',
    labelKey: 'register.curriculumOptions.englishLanguageArts',
  },
  { value: 'Math', labelKey: 'register.curriculumOptions.math' },
  {
    value: 'Physical Education',
    labelKey: 'register.curriculumOptions.physicalEducation',
  },
  { value: 'Health', labelKey: 'register.curriculumOptions.health' },
  { value: 'Fine Arts', labelKey: 'register.curriculumOptions.fineArts' },
  {
    value: 'Special Projects',
    labelKey: 'register.curriculumOptions.specialProjects',
  },
  {
    value: 'Locally Developed Course',
    labelKey: 'register.curriculumOptions.locallyDeveloped',
  },
  { value: 'Other', labelKey: 'register.curriculumOptions.other' },
] as const

export function createEmptyRegistrationDraft(): RegistrationDraft {
  return {
    accountType: null,
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    confirmEmail: '',
    password: '',
    confirmPassword: '',
    school: '',
    grade: '',
    curriculum: '',
    teacher: null,
    postalCode: '',
    objective: '',
  }
}
