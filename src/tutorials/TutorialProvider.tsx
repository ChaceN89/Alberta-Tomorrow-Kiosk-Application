/**
  File: TutorialProvider.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Manage tutorial lifecycle and render the currently enabled tutorial.

  Usage:
  - Wrap the app routes once, inside BrowserRouter.

  Notes:
  - Base Camp is the only registered tutorial; other definitions remain parked.
 */

// React
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

// Routing
import { useLocation, useNavigate } from 'react-router-dom'

// Application code
import {
  scrollElementIntoView,
  type ScrollOperation,
} from '@/components/overlays/scrollElementIntoView'
import { createTutorialProgressStorage } from '@/save-data/tutorial-progress/createTutorialProgressStorage'
import {
  getTutorialAutoStartEnabled,
  resetTutorialAutoStartPreference,
  setTutorialAutoStartEnabled,
} from '@/save-data/tutorial-progress/tutorialAutoStartStorage'
import { scheduleTutorialStart } from './utils/scheduleTutorialStart'
import {
  enabledTutorials,
  getEnabledTutorial,
  tutorialRenderers,
  type EnabledTutorialId,
} from './tutorialRegistry'
import type { TutorialTransitionType } from './types'
import { TutorialContext } from './useTutorial'

type TutorialProviderProps = {
  children: ReactNode
}

function hasIncompleteAutoStartTutorial() {
  return enabledTutorials.some(
    (tutorial) =>
      tutorial.route &&
      tutorial.autoStartDelayMs !== undefined &&
      !createTutorialProgressStorage(
        tutorial.completionStorageKey,
      ).hasCompleted(),
  )
}

export function TutorialProvider({ children }: TutorialProviderProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [isAutoStartEnabled, setIsAutoStartEnabled] = useState(
    getTutorialAutoStartEnabled,
  )
  const [activeTutorialId, setActiveTutorialId] =
    useState<EnabledTutorialId | null>(null)
  const [stepIndex, setStepIndex] = useState<number | null>(null)
  const [transitionType, setTransitionType] =
    useState<TutorialTransitionType>('initial')
  const [isAutoStartPending, setIsAutoStartPending] = useState(
    () => getTutorialAutoStartEnabled() && hasIncompleteAutoStartTutorial(),
  )
  const pendingStepScrollRef = useRef<ScrollOperation | null>(null)
  const activeTutorial = activeTutorialId
    ? getEnabledTutorial(activeTutorialId)
    : null

  useEffect(() => {
    if (!isAutoStartPending || !isAutoStartEnabled) return

    const tutorial = enabledTutorials.find(
      (candidate) =>
        candidate.route === pathname &&
        candidate.autoStartDelayMs !== undefined &&
        !createTutorialProgressStorage(
          candidate.completionStorageKey,
        ).hasCompleted(),
    )
    if (!tutorial || tutorial.autoStartDelayMs === undefined) return

    return scheduleTutorialStart(() => {
      setIsAutoStartPending(false)
      setActiveTutorialId(tutorial.id)
      setStepIndex(0)
      setTransitionType('initial')
    }, tutorial.autoStartDelayMs)
  }, [isAutoStartEnabled, isAutoStartPending, pathname])

  const setAutoStartEnabled = useCallback((isEnabled: boolean) => {
    if (!setTutorialAutoStartEnabled(isEnabled)) return false

    setIsAutoStartEnabled(isEnabled)
    setIsAutoStartPending(isEnabled && hasIncompleteAutoStartTutorial())
    return true
  }, [])

  const resetAutoStartPreference = useCallback(() => {
    if (!resetTutorialAutoStartPreference()) return false

    setIsAutoStartEnabled(true)
    setIsAutoStartPending(hasIncompleteAutoStartTutorial())
    return true
  }, [])

  const cancelPendingStepScroll = useCallback(() => {
    const pendingScroll = pendingStepScrollRef.current
    pendingStepScrollRef.current = null
    pendingScroll?.cancel()
  }, [])

  const moveToStep = useCallback(
    (nextStepIndex: number) => {
      if (pendingStepScrollRef.current) return

      const step = activeTutorial?.steps[nextStepIndex]
      const target =
        step?.target && step.autoScroll !== false
          ? document.querySelector(step.target.selector)
          : null
      const scrollOperation =
        step && target
          ? scrollElementIntoView(target, step.scrollDurationMs)
          : null
      const showStep = () => {
        setTransitionType('step')
        setStepIndex(nextStepIndex)
      }

      if (!scrollOperation) {
        showStep()
        return
      }

      pendingStepScrollRef.current = scrollOperation
      void scrollOperation.finished.then(() => {
        if (pendingStepScrollRef.current !== scrollOperation) return
        pendingStepScrollRef.current = null
        showStep()
      })
    },
    [activeTutorial],
  )

  const previous = useCallback(() => {
    if (stepIndex === null) return
    const previousStepIndex = Math.max(stepIndex - 1, 0)
    if (previousStepIndex !== stepIndex) moveToStep(previousStepIndex)
  }, [moveToStep, stepIndex])

  const next = useCallback(() => {
    if (stepIndex === null || !activeTutorial) return
    const nextStepIndex = Math.min(
      stepIndex + 1,
      activeTutorial.steps.length - 1,
    )
    if (nextStepIndex !== stepIndex) moveToStep(nextStepIndex)
  }, [activeTutorial, moveToStep, stepIndex])

  const finish = useCallback(() => {
    cancelPendingStepScroll()
    if (activeTutorial) {
      createTutorialProgressStorage(
        activeTutorial.completionStorageKey,
      ).markCompleted()
    }
    setIsAutoStartPending(false)
    setActiveTutorialId(null)
    setStepIndex(null)
    setTransitionType('initial')
  }, [activeTutorial, cancelPendingStepScroll])

  const startTutorial = useCallback(
    (tutorialId: EnabledTutorialId) => {
      const tutorial = getEnabledTutorial(tutorialId)
      cancelPendingStepScroll()
      setIsAutoStartPending(false)
      setActiveTutorialId(tutorial.id)
      if (tutorial.route && pathname !== tutorial.route) {
        navigate(tutorial.route)
      }
      setStepIndex(0)
      setTransitionType('initial')
    },
    [cancelPendingStepScroll, navigate, pathname],
  )

  const resetFlag = useCallback(
    (tutorialId: EnabledTutorialId = 'base-camp') => {
      const tutorial = getEnabledTutorial(tutorialId)
      createTutorialProgressStorage(tutorial.completionStorageKey).reset()
    },
    [],
  )

  const restartTutorial = useCallback(
    (tutorialId: EnabledTutorialId = 'base-camp') => {
      resetFlag(tutorialId)
      startTutorial(tutorialId)
    },
    [resetFlag, startTutorial],
  )

  const contextValue = useMemo(
    () => ({
      activeTutorial,
      isActive:
        activeTutorial !== null &&
        (!activeTutorial.route || pathname === activeTutorial.route),
      stepIndex: stepIndex ?? 0,
      transitionType,
      isAutoStartEnabled,
      setAutoStartEnabled,
      resetAutoStartPreference,
      previous,
      next,
      finish,
      startTutorial,
      resetFlag,
      restartTutorial,
    }),
    [
      activeTutorial,
      finish,
      isAutoStartEnabled,
      next,
      pathname,
      previous,
      resetAutoStartPreference,
      resetFlag,
      restartTutorial,
      setAutoStartEnabled,
      startTutorial,
      stepIndex,
      transitionType,
    ],
  )

  const ActiveTutorial = activeTutorial
    ? tutorialRenderers[activeTutorial.id]
    : null

  return (
    <TutorialContext.Provider value={contextValue}>
      {children}
      {ActiveTutorial && <ActiveTutorial />}
    </TutorialContext.Provider>
  )
}
