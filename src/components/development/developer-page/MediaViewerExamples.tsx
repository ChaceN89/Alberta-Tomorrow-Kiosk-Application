/**
  File: MediaViewerExamples.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 16, 2026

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
  const { i18n } = useTranslation('global')
  const { openImage, openMessage, openModel } = useMediaViewer()

  return (
    <section
      aria-labelledby="developer-media-viewer-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h2 id="developer-media-viewer-title">Media viewer</h2>
        <p className="text-muted">
          Open each of the viewer's supported content types.
        </p>
      </div>
      <div className="panel flex flex-wrap gap-3 p-5 md:p-6">
        <button
          type="button"
          className="button"
          onClick={(event) =>
            openMessage(
              {
                title: 'Field note',
                subtitle: 'A sample message',
                message:
                  'This example opens a message in the shared media viewer. Use it to check the layout, scrolling, and close transition.',
              },
              { origin: event.currentTarget },
            )
          }
        >
          Open message example
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={(event) =>
            openImage(
              {
                title: 'A fox family',
                description:
                  'A sample image from the Alberta wildlife collection.',
                src: foxFamilyImage.src,
                alt: 'A fox family resting together.',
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
          Open image example
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={(event) =>
            openModel(
              {
                ...oilBarrelModelAsset.content,
                title: 'Oil barrel',
                description: 'A sample 3D model from the geology activity.',
                hotspots: translateMediaHotspots(
                  oilBarrelModelAsset.content.hotspots,
                  (key) => i18n.t(key, { ns: 'geology', defaultValue: key }),
                ),
              },
              { origin: event.currentTarget },
            )
          }
        >
          Open 3D model example
        </button>
      </div>
    </section>
  )
}
