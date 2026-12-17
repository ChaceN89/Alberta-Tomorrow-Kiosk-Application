/**
  File: BaseCampTutorial.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Render the Base Camp tutorial with shared spotlight and target highlighting.

  Usage:
  - Mounted by TutorialProvider while the Base Camp tutorial is active.

  Notes:
  - Targetless steps use a full-page dimmer; anchored steps cut out their target.
 */

// React
import { useEffect, useId, useMemo, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Assets
import logo from '@/assets/expedition.svg'

// Application code
import { TargetSpotlight } from '@/components/overlays/TargetSpotlight'
import { useTargetHighlight } from '@/components/overlays/useTargetHighlight'
import { TutorialPopover } from '@/tutorials/components/TutorialPopover'
import { TutorialStepContent } from '@/tutorials/components/TutorialStepContent'
import { useTutorialAnchorMeasurement } from '@/tutorials/hooks/useTutorialAnchorMeasurement'
import { useTutorial } from '@/tutorials/useTutorial'
import {
  getSideTutorialPosition,
  getVerticalTutorialPosition,
} from '@/tutorials/utils/tutorialPositioning'
import { baseCampTutorial } from './definition'

export function BaseCampTutorial() {
  const { t } = useTranslation('tutorials')
  const {
    activeTutorial,
    isActive,
    stepIndex,
    transitionType,
    isAutoStartEnabled,
    setAutoStartEnabled,
    previous,
    next,
    finish,
  } = useTutorial()
  const [preferenceError, setPreferenceError] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const isTutorialActive =
    isActive && activeTutorial?.id === baseCampTutorial.id
  const step = isTutorialActive ? baseCampTutorial.steps[stepIndex] : undefined
  const targetConfig = step && 'target' in step ? step.target : undefined
  const selector = targetConfig?.selector ?? null
  const spotlightSelectors = useMemo(
    () => (selector ? [selector] : []),
    [selector],
  )
  const measurement = useTutorialAnchorMeasurement({
    anchor: step?.id ?? null,
    selector,
    popupRef: dialogRef,
    scrollTargetIntoView: step?.autoScroll ?? true,
    scrollDurationMs: step?.scrollDurationMs,
  })
  useEffect(() => {
    if (!isTutorialActive || !step) return

    const cleanup = step.onEnter?.()
    return () => {
      cleanup?.()
      step.onExit?.()
    }
  }, [isTutorialActive, step])
  const target = step && measurement?.anchor === step.id ? measurement : null
  const position =
    target && targetConfig
      ? targetConfig.placement === 'above' || targetConfig.placement === 'below'
        ? getVerticalTutorialPosition(
            target.targetRect,
            target.popupSize,
            targetConfig.placement,
          )
        : getSideTutorialPosition(
            target.targetRect,
            target.popupSize,
            window.innerWidth - 16,
          )
      : null
  const isLastStep = stepIndex === baseCampTutorial.steps.length - 1
  const isCentered = targetConfig === undefined

  useTargetHighlight({
    selector,
    active: target !== null,
    tone: 'tutorial',
  })

  if (!isTutorialActive || !step) return null

  const handleCancel = () => {
    if (
      document.activeElement instanceof Element &&
      document.activeElement.closest('[id$="-dev-tools-root"]')
    ) {
      return
    }

    finish()
  }

  return (
    <>
      <TargetSpotlight
        selectors={spotlightSelectors}
        active={isTutorialActive && (!selector || target !== null)}
      />
      <TutorialPopover
        key={step.id}
        modal
        popupRef={dialogRef}
        titleId={titleId}
        descriptionId={descriptionId}
        transitionType={transitionType}
        position={position}
        isVisible={!selector || target !== null}
        className={`tutorial-dialog--base-camp text-ink ${
          isCentered
            ? 'm-auto w-[min(36.4rem,calc(100vw-2rem))]'
            : 'w-[min(28.6rem,calc(100vw-2rem))]'
        }`}
        onEscape={handleCancel}
      >
        <TutorialStepContent
          titleId={titleId}
          descriptionId={descriptionId}
          stepLabel={t('tutorialStepCount', {
            current: stepIndex + 1,
            total: baseCampTutorial.steps.length,
          })}
          stepLabelClassName="text-xs font-semibold text-muted"
          title={t(`${step.contentKey}.title`)}
          titleClassName="text-xl"
          description={t(`${step.contentKey}.description`)}
          leadingContent={
            isCentered && step.id === 'welcome' ? (
              <img src={logo} alt="" className="size-14" />
            ) : undefined
          }
          className="relative p-5 md:p-6"
          previousAction={
            stepIndex > 0
              ? { label: t('previous'), onClick: previous }
              : undefined
          }
          skipAction={
            !isLastStep ? { label: t('skip'), onClick: finish } : undefined
          }
          nextAction={{
            label:
              step.id === 'welcome'
                ? t('welcome.start')
                : step.id === 'finish'
                  ? t('finish.start')
                  : t('next'),
            onClick: isLastStep ? finish : next,
            autoFocus: true,
          }}
        >
          {step.image && (
            <figure className="tutorial-step-image-group">
              <img
                src={step.image.src}
                alt={t(step.image.altTextKey, {
                  defaultValue: step.image.altTextKey,
                })}
                className="tutorial-step-image"
              />
              {step.image.captionKey && (
                <figcaption className="text-sm text-muted">
                  {t(step.image.captionKey, {
                    defaultValue: step.image.captionKey,
                  })}
                </figcaption>
              )}
            </figure>
          )}
          {step.extraContent}
          {step.id === 'welcome' && (
            <>
              <ul className="list-disc space-y-2 pl-5 text-muted">
                {t('welcome.structure', { returnObjects: true }).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {!isAutoStartEnabled && (
                <p className="text-sm text-muted">
                  {t('welcome.autoStartDisabled')}
                </p>
              )}
              {isAutoStartEnabled && (
                <button
                  type="button"
                  className="text-link justify-self-start text-sm"
                  onClick={() => {
                    const didSavePreference = setAutoStartEnabled(false)
                    setPreferenceError(!didSavePreference)
                  }}
                >
                  {t('welcome.disableAutoStart')}
                </button>
              )}
              {preferenceError && (
                <p role="alert" className="text-sm text-red-700">
                  {t('preferenceSaveError')}
                </p>
              )}
            </>
          )}
        </TutorialStepContent>
      </TutorialPopover>
    </>
  )
}
