/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define a 3D object placed on the map, such as an oversized landmark.

  Usage:
  - Study areas list their objects; MapObjectLayer draws them.

  Notes:
  - Models are OBJ files. heightMeters is the height the object is drawn at, so a small
    model can be scaled up to read as a landmark. Add a hotspot at the same spot to let
    players open it closer.
 */
export type MapObjectDefinition = {
  id: string
  coordinates: [number, number]
  model: {
    src: string
    mtlUrl?: string
    textureUrls?: Readonly<Record<string, string>> // Texture file name to its URL.
  }
  heightMeters: number
  headingDegrees?: number // Clockwise from north; defaults to 0.
}
