/**
  File: loadObjModel.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Load an OBJ model (with its material and textures) and size it to a height.

  Usage:
  - Call from the map object layer; the result stands on z = 0 with +z up, in meters.

  Notes:
  - OBJ files are y-up; the result is turned so the map's z axis is up.
 */

// 3D libraries
import { Box3, DoubleSide, Group, LoadingManager, Mesh, Vector3 } from 'three'
import type { Material, Object3D } from 'three'
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'

// Application code
import type { MapObjectDefinition } from './types'

// Function: Resolve a texture file name to the URL the bundler gave it.
function createManager(
  textureUrls: MapObjectDefinition['model']['textureUrls'],
) {
  const manager = new LoadingManager()
  const files = new Map(
    Object.entries(textureUrls ?? {}).map(([name, url]) => [
      name.toLowerCase(),
      url,
    ]),
  )
  manager.setURLModifier((url) => {
    const fileName = url.split(/[?#]/)[0].split(/[\\/]/).pop()?.toLowerCase()
    return fileName ? (files.get(fileName) ?? url) : url
  })
  return manager
}

// Function: Stand the model on z = 0, centered, scaled to the wanted height.
function fitModel(model: Object3D, heightMeters: number) {
  const box = new Box3().setFromObject(model)
  const size = box.getSize(new Vector3())
  const center = box.getCenter(new Vector3())
  const scale = heightMeters / Math.max(size.y, 0.0001)
  model.position.set(-center.x, -box.min.y, -center.z)

  const root = new Group()
  root.add(model)
  root.scale.setScalar(scale)
  root.rotation.x = Math.PI / 2
  const holder = new Group()
  holder.add(root)
  holder.traverse((child) => {
    if (!(child instanceof Mesh)) return
    const materials: Material[] = Array.isArray(child.material)
      ? child.material
      : [child.material]
    materials.forEach((material) => {
      material.side = DoubleSide
    })
  })
  return holder
}

export async function loadObjModel(
  definition: MapObjectDefinition,
): Promise<Group> {
  const { src, mtlUrl, textureUrls } = definition.model
  const manager = createManager(textureUrls)
  const loader = new OBJLoader(manager)

  if (mtlUrl) {
    const materials = await new MTLLoader(manager).loadAsync(mtlUrl)
    materials.preload()
    loader.setMaterials(materials)
  }

  return fitModel(await loader.loadAsync(src), definition.heightMeters)
}
