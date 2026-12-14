/**
  File: ModelViewerCanvas.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render FBX and OBJ models with mouse and touch orbit controls.

  Usage:
  - Rendered by ModelViewerBody for content opened in the shared media viewer.

  Notes:
  - FBX PSD references and OBJ material texture filenames use supplied asset URLs.
 */
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Box3,
  DirectionalLight,
  HemisphereLight,
  LoadingManager,
  Mesh,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Group,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'
import type {
  MediaHotspotCopy,
  ModelViewerContent,
  ModelViewerHotspot,
} from '../provider/types'
import { ExpandableText } from './ExpandableText'
import { MediaHotspotLayer } from './MediaHotspotLayer'

type ModelViewerCanvasProps = {
  content: ModelViewerContent
  onHotspotHover?: (hotspot: MediaHotspotCopy) => void
  onHotspotSelect?: (hotspot: MediaHotspotCopy) => void
  onModelPointSelect?: (position: ModelViewerHotspot['position']) => void
}

type ModelLoadState =
  | { assetKey: string; status: 'loaded' }
  | { assetKey: string; status: 'error'; message: string }

function getModelAssetKey(content: ModelViewerContent) {
  if (content.format === 'fbx') {
    return `fbx:${content.src}:${content.textureUrl ?? ''}`
  }

  return `obj:${content.src}:${content.mtlUrl ?? ''}:${JSON.stringify(
    content.textureUrls ?? {},
  )}`
}

function disposeModel(model: Group) {
  model.traverse((child) => {
    if (!(child instanceof Mesh)) return

    child.geometry.dispose()
    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material]

    for (const material of materials) {
      if ('map' in material && material.map instanceof Texture) {
        material.map.dispose()
      }
      material.dispose()
    }
  })
}

export function ModelViewerCanvas({
  content,
  onHotspotHover,
  onHotspotSelect,
  onModelPointSelect,
}: ModelViewerCanvasProps) {
  const { t } = useTranslation('moduleTools')
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const markerElementsRef = useRef(new Map<string, HTMLDivElement>())
  const hotspotsRef = useRef(content.hotspots)
  const onModelPointSelectRef = useRef(onModelPointSelect)
  const [loadState, setLoadState] = useState<ModelLoadState | null>(null)
  const assetKey = getModelAssetKey(content)
  const format = content.format
  const modelSrc = content.src
  const hotspots = content.hotspots
  const isPlacementMode = onModelPointSelect !== undefined
  const fbxTextureUrl =
    content.format === 'fbx' ? content.textureUrl : undefined
  const mtlUrl = content.format === 'obj' ? content.mtlUrl : undefined
  const textureUrls = content.format === 'obj' ? content.textureUrls : undefined
  const isCurrentLoadState = loadState?.assetKey === assetKey
  const isLoaded = isCurrentLoadState && loadState.status === 'loaded'
  const loadError =
    isCurrentLoadState && loadState.status === 'error'
      ? loadState.message
      : null

  useEffect(() => {
    hotspotsRef.current = content.hotspots
    onModelPointSelectRef.current = onModelPointSelect
  }, [content.hotspots, onModelPointSelect])

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current

    if (!stage || !canvas) return

    let isDisposed = false
    let frameId = 0
    let model: Group | null = null
    let hasAssetError = false
    let renderer: WebGLRenderer

    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
    } catch (error) {
      console.error('Unable to initialize the 3D model viewer.', error)
      window.queueMicrotask(() => {
        if (isDisposed) return

        setLoadState({
          assetKey,
          status: 'error',
          message: t('mediaViewer.modelUnavailable'),
        })
      })
      return () => {
        isDisposed = true
      }
    }

    renderer.outputColorSpace = SRGBColorSpace
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))

    const scene = new Scene()
    const camera = new PerspectiveCamera(40, 1, 0.1, 100)
    const ambientLight = new HemisphereLight(0xffffff, 0x4a6259, 2)
    const keyLight = new DirectionalLight(0xffffff, 2.5)
    const fillLight = new DirectionalLight(0xffffff, 1.2)
    keyLight.position.set(4, 6, 5)
    fillLight.position.set(-5, 2, -4)
    scene.add(ambientLight, keyLight, fillLight)

    const controls = new OrbitControls(camera, canvas)
    controls.enableDamping = true
    controls.enablePan = false
    controls.cursorStyle = isPlacementMode ? 'auto' : 'grab'
    canvas.style.cursor = isPlacementMode ? 'crosshair' : 'grab'
    controls.minDistance = 3
    controls.maxDistance = 6

    const resize = () => {
      const width = stage.clientWidth
      const height = stage.clientHeight
      if (width <= 0 || height <= 0) return

      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(stage)
    resize()

    const manager = new LoadingManager()
    if (format === 'fbx' && fbxTextureUrl) {
      manager.setURLModifier((url) =>
        url.toLowerCase().endsWith('.psd') ? fbxTextureUrl : url,
      )
    } else if (format === 'obj' && textureUrls) {
      const textureFiles = new Map(
        Object.entries(textureUrls).map(([name, url]) => [
          name.toLowerCase(),
          url,
        ]),
      )
      manager.setURLModifier((url) => {
        const fileName = url
          .split(/[?#]/)[0]
          .split(/[\\/]/)
          .pop()
          ?.toLowerCase()

        return fileName ? (textureFiles.get(fileName) ?? url) : url
      })
    }
    manager.onError = (url) => {
      if (isDisposed) return

      hasAssetError = true
      const error = new Error(`Unable to load 3D model asset: ${url}`)
      console.error(error)
      setLoadState({
        assetKey,
        status: 'error',
        message: t('mediaViewer.modelError'),
      })
    }

    const handleModelLoaded = (loadedModel: Group) => {
      if (isDisposed) {
        disposeModel(loadedModel)
        return
      }

      const bounds = new Box3().setFromObject(loadedModel)
      const size = bounds.getSize(new Vector3())
      const center = bounds.getCenter(new Vector3())
      const maxDimension = Math.max(size.x, size.y, size.z)

      if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
        const error = new Error('The 3D model has invalid dimensions.')
        console.error(error)
        disposeModel(loadedModel)
        setLoadState({
          assetKey,
          status: 'error',
          message: t('mediaViewer.modelError'),
        })
        return
      }

      loadedModel.traverse((child) => {
        if (!(child instanceof Mesh)) return

        child.castShadow = true
        child.receiveShadow = true
        const materials = Array.isArray(child.material)
          ? child.material
          : [child.material]

        for (const material of materials) {
          if ('map' in material && material.map instanceof Texture) {
            material.map.colorSpace = SRGBColorSpace
          }
        }
      })

      const scale = 3 / maxDimension
      loadedModel.scale.setScalar(scale)
      loadedModel.position.set(
        -center.x * scale,
        -center.y * scale,
        -center.z * scale,
      )
      scene.add(loadedModel)
      model = loadedModel

      camera.position.set(4.5, 3.2, 5.5)
      camera.lookAt(0, 0, 0)
      controls.target.set(0, 0, 0)
      controls.update()
      controls.saveState()

      if (!hasAssetError) {
        setLoadState({ assetKey, status: 'loaded' })
      }
    }

    const handleLoadError = (error: unknown) => {
      if (isDisposed) return

      console.error(`Unable to load 3D model: ${modelSrc}`, error)
      setLoadState({
        assetKey,
        status: 'error',
        message: t('mediaViewer.modelError'),
      })
    }

    if (format === 'fbx') {
      new FBXLoader(manager).load(
        modelSrc,
        handleModelLoaded,
        undefined,
        handleLoadError,
      )
    } else {
      const loadObj = (
        materials?: Parameters<OBJLoader['setMaterials']>[0],
      ) => {
        const loader = new OBJLoader(manager)
        if (materials) loader.setMaterials(materials)
        loader.load(modelSrc, handleModelLoaded, undefined, handleLoadError)
      }

      if (mtlUrl) {
        new MTLLoader(manager).load(
          mtlUrl,
          (materials) => {
            if (isDisposed) return

            materials.preload()
            loadObj(materials)
          },
          undefined,
          handleLoadError,
        )
      } else {
        loadObj()
      }
    }

    const raycaster = new Raycaster()
    const pointer = new Vector2()
    let pointerStart: { x: number; y: number; id: number } | null = null
    let pointerDragged = false
    const handlePointerDown = (event: PointerEvent) => {
      if (
        !onModelPointSelectRef.current ||
        !event.isPrimary ||
        event.button !== 0
      ) {
        return
      }

      pointerStart = { x: event.clientX, y: event.clientY, id: event.pointerId }
      pointerDragged = false
    }
    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerStart || event.pointerId !== pointerStart.id) return

      if (
        Math.hypot(
          event.clientX - pointerStart.x,
          event.clientY - pointerStart.y,
        ) > 4
      ) {
        pointerDragged = true
        canvas.style.cursor = 'grabbing'
      }
    }
    const handlePointerUp = (event: PointerEvent) => {
      if (!pointerStart || event.pointerId !== pointerStart.id) return
      canvas.style.cursor = 'crosshair'
    }
    const handlePointerCancel = (event: PointerEvent) => {
      if (!pointerStart || event.pointerId !== pointerStart.id) return
      pointerStart = null
      pointerDragged = false
      canvas.style.cursor = 'crosshair'
    }
    const handleCanvasClick = (event: MouseEvent) => {
      if (
        !model ||
        !onModelPointSelectRef.current ||
        !pointerStart ||
        pointerDragged
      ) {
        pointerStart = null
        pointerDragged = false
        return
      }
      pointerStart = null
      pointerDragged = false

      const bounds = canvas.getBoundingClientRect()
      if (bounds.width <= 0 || bounds.height <= 0) return

      pointer.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
      )
      scene.updateMatrixWorld(true)
      camera.updateMatrixWorld()
      raycaster.setFromCamera(pointer, camera)
      const intersection = raycaster.intersectObject(model, true)[0]
      if (!intersection) return

      const position = model.worldToLocal(intersection.point.clone())
      onModelPointSelectRef.current({
        x: position.x,
        y: position.y,
        z: position.z,
      })
    }
    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerup', handlePointerUp)
    canvas.addEventListener('pointercancel', handlePointerCancel)
    canvas.addEventListener('click', handleCanvasClick)

    const renderFrame = () => {
      frameId = window.requestAnimationFrame(renderFrame)
      controls.update()
      scene.updateMatrixWorld(true)
      camera.updateMatrixWorld()
      if (model) {
        const width = stage.clientWidth
        const height = stage.clientHeight

        for (const hotspot of hotspotsRef.current ?? []) {
          const marker = markerElementsRef.current.get(hotspot.id)
          if (!marker || width <= 0 || height <= 0) continue

          const worldPosition = new Vector3(
            hotspot.position.x,
            hotspot.position.y,
            hotspot.position.z,
          ).applyMatrix4(model.matrixWorld)
          const projected = worldPosition.clone().project(camera)
          const inView =
            projected.z >= -1 &&
            projected.z <= 1 &&
            projected.x >= -1 &&
            projected.x <= 1 &&
            projected.y >= -1 &&
            projected.y <= 1

          if (!inView) {
            marker.style.visibility = 'hidden'
            continue
          }

          const direction = worldPosition.clone().sub(camera.position)
          const distance = direction.length()
          raycaster.set(camera.position, direction.normalize())
          const nearestHit = raycaster.intersectObject(model, true)[0]
          const isOccluded =
            nearestHit !== undefined && nearestHit.distance < distance - 0.025

          marker.style.left = `${((projected.x + 1) / 2) * width}px`
          marker.style.top = `${((1 - projected.y) / 2) * height}px`
          marker.dataset.align = projected.x < 0 ? 'left' : 'right'
          marker.dataset.placement = projected.y > 0 ? 'below' : 'above'
          marker.style.visibility = isOccluded ? 'hidden' : 'visible'
        }
      }
      renderer.render(scene, camera)
    }
    renderFrame()

    return () => {
      isDisposed = true
      window.cancelAnimationFrame(frameId)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', handlePointerUp)
      canvas.removeEventListener('pointercancel', handlePointerCancel)
      canvas.removeEventListener('click', handleCanvasClick)
      resizeObserver.disconnect()
      controls.dispose()
      if (model) disposeModel(model)
      renderer.dispose()
    }
  }, [
    assetKey,
    fbxTextureUrl,
    format,
    isPlacementMode,
    modelSrc,
    mtlUrl,
    t,
    textureUrls,
  ])

  return (
    <div className="media-viewer-model">
      {content.description && (
        <div className="shrink-0 border-b border-line px-4 py-3 md:px-6">
          <ExpandableText text={content.description} />
        </div>
      )}
      <div ref={stageRef} className="media-viewer-model__stage">
        <canvas
          ref={canvasRef}
          aria-label={content.title}
          className="media-viewer-model__canvas"
        />
        {hotspots && hotspots.length > 0 && (
          <div className="media-viewer-model__hotspots">
            <MediaHotspotLayer
              hotspots={hotspots}
              variant={isPlacementMode ? 'editor' : 'viewer'}
              registerMarker={(id, element) => {
                if (element) markerElementsRef.current.set(id, element)
                else markerElementsRef.current.delete(id)
              }}
              onHotspotHover={onHotspotHover}
              onHotspotSelect={onHotspotSelect}
            />
          </div>
        )}
        {!isLoaded && !loadError && (
          <p role="status" className="media-viewer-model__status text-muted">
            {t('mediaViewer.modelLoading')}
          </p>
        )}
        {loadError && (
          <p
            role="alert"
            className="media-viewer-model__status media-viewer-model__status--error"
          >
            {loadError}
          </p>
        )}
      </div>
      <p className="px-4 pb-3 text-center text-sm text-muted">
        {t('mediaViewer.modelInstructions')}
      </p>
    </div>
  )
}
