/**
  File: MediaViewerExamples.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Exercise message, image, and 3D model content in the shared media viewer.

  Usage:
  - Rendered by DeveloperPage inside the app's MediaViewerProvider.

  Notes:
  - The image and model use assets already included by the wildlife and geology modules.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import { oilBarrelModelAsset } from '@/modules/testing-geology/data/models'
import { foxFamilyImage } from '@/modules/testing-foxes-of-alberta/data/images'
import { translateMediaHotspots } from '@/modules/utils/translateMediaHotspots'

export function MediaViewerExamples() {
  const { t, i18n } = useTranslation('development')
  const { openImage, openMessage, openModel } = useMediaViewer()

  return (
    <section
      aria-labelledby="developer-media-viewer-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h2 id="developer-media-viewer-title">{t('mediaViewerExamples')}</h2>
        <p className="text-muted">{t('mediaViewerExamplesDescription')}</p>
      </div>
      <div className="panel flex flex-wrap gap-3 p-5 md:p-6">
        <button
          type="button"
          className="button"
          onClick={(event) =>
            openMessage(
              {
                title: t('viewerMessageTitle'),
                subtitle: t('viewerMessageSubtitle'),
                message: t('viewerMessageBody'),
              },
              { origin: event.currentTarget },
            )
          }
        >
          {t('openMessageExample')}
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={(event) =>
            openImage(
              {
                title: t('viewerImageTitle'),
                description: t('viewerImageDescription'),
                src: foxFamilyImage.src,
                alt: t('viewerImageAlt'),
                hotspots: translateMediaHotspots(
                  foxFamilyImage.hotspots,
                  (key) =>
                    i18n.t(key, { ns: 'wildlifeFinder', defaultValue: key }),
                ),
              },
              { origin: event.currentTarget },
            )
          }
        >
          {t('openImageExample')}
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={(event) =>
            openModel(
              {
                ...oilBarrelModelAsset.content,
                title: t('viewerModelTitle'),
                description: t('viewerModelDescription'),
                hotspots: translateMediaHotspots(
                  oilBarrelModelAsset.content.hotspots,
                  (key) => i18n.t(key, { ns: 'geology', defaultValue: key }),
                ),
              },
              { origin: event.currentTarget },
            )
          }
        >
          {t('openModelExample')}
        </button>
      </div>
    </section>
  )
}
