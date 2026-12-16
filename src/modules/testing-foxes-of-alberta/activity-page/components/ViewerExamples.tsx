/**
  File: ViewerExamples.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Demonstrate message and image content in the shared media viewer.
  - Record each configured journal checkpoint when its content is opened.

  Usage:
  - Rendered in the wildlife module activity page.

  Notes:
  - Content and interface copy are localized in module.wildlifeFinder.json.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type {
  ModuleCheckpointProps,
  ModuleJournalDiscoveryProps,
} from '@/modules/types'
import { translateMediaHotspots } from '@/modules/utils/translateMediaHotspots'
import {
  foxFamilyImageCheckpoint,
  foxFieldListCheckpoint,
  foxFieldMessageCheckpoint,
} from '@/modules/testing-foxes-of-alberta/journal/checkpoints'
import { foxFamilyImage } from '@/modules/testing-foxes-of-alberta/data/images'
import {
  foxFieldList,
  foxFieldMessage,
} from '@/modules/testing-foxes-of-alberta/data/messages'

type ViewerExamplesProps = ModuleCheckpointProps & ModuleJournalDiscoveryProps

export function ViewerExamples({
  completeCheckpoint,
  recordJournalDiscovery,
}: ViewerExamplesProps) {
  const { t, i18n } = useTranslation('wildlifeFinder')
  const { openImage, openMessage } = useMediaViewer()

  return (
    <section aria-labelledby="viewer-examples-title" className="space-y-4">
      <div className="space-y-2">
        <h2 id="viewer-examples-title">{t('viewer.heading')}</h2>
        <p className="text-muted">{t('viewer.description')}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <article className="panel flex flex-col items-start gap-4 p-5 md:p-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">
              {t(foxFieldMessage.content.title)}
            </h3>
            <p className="text-muted">{t('viewer.message.preview')}</p>
          </div>
          <button
            type="button"
            className="button mt-auto"
            onClick={(event) =>
              openMessage(
                {
                  title: t(foxFieldMessage.content.title),
                  subtitle: foxFieldMessage.content.subtitle
                    ? t(foxFieldMessage.content.subtitle)
                    : undefined,
                  message: t(foxFieldMessage.content.message),
                },
                {
                  onOpen: () => completeCheckpoint(foxFieldMessageCheckpoint),
                  origin: event.currentTarget,
                },
              )
            }
          >
            {t('viewer.message.open')}
          </button>
        </article>
        <article className="panel flex flex-col items-start gap-4 p-5 md:p-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">
              {t(foxFieldList.content.title)}
            </h3>
            <p className="text-muted">{t('viewer.list.preview')}</p>
          </div>
          <button
            type="button"
            className="button mt-auto"
            onClick={(event) =>
              openMessage(
                {
                  title: t(foxFieldList.content.title),
                  subtitle: foxFieldList.content.subtitle
                    ? t(foxFieldList.content.subtitle)
                    : undefined,
                  message: t(foxFieldList.content.message),
                  images:
                    foxFieldList.content.images?.map((image) => ({
                      ...image,
                      alt: t(image.alt),
                    })) ?? [],
                },
                {
                  onOpen: () => completeCheckpoint(foxFieldListCheckpoint),
                  origin: event.currentTarget,
                },
              )
            }
          >
            {t('viewer.list.open')}
          </button>
        </article>
        <article className="panel flex flex-col items-start gap-4 p-5 md:p-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">
              {t(foxFamilyImage.viewer.title)}
            </h3>
            <p className="text-muted">{t('viewer.image.preview')}</p>
          </div>
          <button
            type="button"
            className="button mt-auto"
            onClick={(event) =>
              openImage(
                {
                  title: t(foxFamilyImage.viewer.title),
                  description: t(foxFamilyImage.viewer.description),
                  alt: t(foxFamilyImage.viewer.alt),
                  src: foxFamilyImage.src,
                  hotspots: translateMediaHotspots(
                    foxFamilyImage.hotspots,
                    (key) =>
                      i18n.t(key, {
                        ns: 'wildlifeFinder',
                        defaultValue: key,
                      }),
                  ),
                },
                {
                  onOpen: () => completeCheckpoint(foxFamilyImageCheckpoint),
                  onHotspotHover: (hotspot) => {
                    if (hotspot.journalDiscoveryId) {
                      recordJournalDiscovery(hotspot.journalDiscoveryId)
                    }
                  },
                  onHotspotSelect: (hotspot) => {
                    if (hotspot.checkpointId) {
                      completeCheckpoint(hotspot.checkpointId)
                    }
                    if (hotspot.journalDiscoveryId) {
                      recordJournalDiscovery(hotspot.journalDiscoveryId)
                    }
                  },
                  origin: event.currentTarget,
                },
              )
            }
          >
            {t('viewer.image.open')}
          </button>
        </article>
      </div>
    </section>
  )
}
