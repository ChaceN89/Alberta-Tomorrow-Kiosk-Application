/**
  File: FlashlightImageStage.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Fit the image to its viewport and reveal target areas under a movable light.

  Usage:
  - Rendered by FlashlightImageFinderDialog.

  Notes:
  - Pointer coordinates and targets share the rendered image's normalized bounds.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { FlashlightImageFinderTarget } from '../types'
import { useFlashlightImageStage } from '../hooks/useFlashlightImageStage'

// Styles
import '@/styles/module-tool-styles/FlashlightImageFinderStage.css'

type FlashlightImageStageProps = {
  imageSrc: string
  imageAlt: string
  instructionsId: string
  targets: readonly FlashlightImageFinderTarget[]
  foundTargetIds: ReadonlySet<string>
  onTargetFound: (targetId: string) => void
}

export function FlashlightImageStage({
  imageSrc,
  imageAlt,
  instructionsId,
  targets,
  foundTargetIds,
  onTargetFound,
}: FlashlightImageStageProps) {
  const { t } = useTranslation('moduleTools')
  const {
    viewportRef,
    imageSize,
    imageFailed,
    imageAttempt,
    stageSize,
    stageStyle,
    viewportStyle,
    handleImageLoad,
    moveLight,
    handleKeyDown,
    isIlluminated,
    getTargetSize,
    retryImage,
    failImage,
  } = useFlashlightImageStage()

  return (
    <div
      ref={viewportRef}
      className="flashlight-image-finder-viewport flashlight-image-finder-stage"
      style={viewportStyle}
      role="group"
      aria-label={t('flashlightImageFinder.searchImage')}
      aria-describedby={instructionsId}
      tabIndex={0}
      onPointerMove={moveLight}
      onPointerDown={moveLight}
      onKeyDown={handleKeyDown}
    >
      {(!imageSize || stageSize.width <= 0 || stageSize.height <= 0) &&
        !imageFailed && (
          <p role="status" className="text-center text-white">
            {t('flashlightImageFinder.imageLoading')}
          </p>
        )}
      {imageFailed && (
        <div role="alert" className="space-y-3 text-center text-white">
          <p>{t('flashlightImageFinder.imageError')}</p>
          <button
            type="button"
            className="button-secondary"
            onClick={retryImage}
          >
            {t('flashlightImageFinder.retry')}
          </button>
        </div>
      )}
      {!imageSize && (
        <img
          key={imageAttempt}
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className="flashlight-image-finder-preload"
          onLoad={handleImageLoad}
          onError={failImage}
        />
      )}
      {imageSize &&
        !imageFailed &&
        stageSize.width > 0 &&
        stageSize.height > 0 && (
          <div
            className="flashlight-image-finder-image-stage"
            style={stageStyle}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              draggable={false}
              className="flashlight-image-finder-image"
              onError={failImage}
            />
            {targets.map((target, index) => {
              const isFound = foundTargetIds.has(target.id)
              const isIlluminatedNow = isIlluminated(target)
              if (!isFound && !isIlluminatedNow) return null
              const showDescription =
                isFound && isIlluminatedNow && Boolean(target.description)
              const descriptionId = `${instructionsId}-target-description-${index}`

              const targetStyle = {
                left: `${target.position.x * 100}%`,
                top: `${target.position.y * 100}%`,
                width: getTargetSize(target),
                height: getTargetSize(target),
              }

              return (
                <button
                  key={target.id}
                  type="button"
                  className="flashlight-image-finder-target"
                  data-found={isFound}
                  data-align={
                    target.position.x > 0.75
                      ? 'right'
                      : target.position.x < 0.2
                        ? 'left'
                        : 'center'
                  }
                  data-place={target.position.y > 0.65 ? 'above' : 'below'}
                  style={targetStyle}
                  aria-describedby={showDescription ? descriptionId : undefined}
                  aria-label={t(
                    isFound
                      ? 'flashlightImageFinder.targetFound'
                      : 'flashlightImageFinder.findTarget',
                    { label: target.label },
                  )}
                  aria-pressed={isFound}
                  onClick={() => onTargetFound(target.id)}
                >
                  <span
                    aria-hidden="true"
                    className="flashlight-image-finder-target-marker"
                  >
                    {isFound ? '✓' : '?'}
                  </span>
                  <span className="flashlight-image-finder-target-label">
                    {target.label}
                    {showDescription && (
                      <span
                        id={descriptionId}
                        className="flashlight-image-finder-target-description"
                      >
                        {target.description}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      <div aria-hidden="true" className="flashlight-image-finder-darkness" />
    </div>
  )
}
