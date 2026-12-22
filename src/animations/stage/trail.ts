import { AdditiveBlending, InstancedMesh, Matrix4, MeshBasicMaterial, PlaneGeometry, Vector3, type Quaternion, type Texture } from 'three'
import type { Trail } from '../choreography'

const MAX_SPARKS = 220
const CORE = 0.032
const HALO = 0.12
const CORE_OPACITY = 0.42
const HALO_OPACITY = 0.1

export interface TrailView {
  readonly meshes: readonly InstancedMesh[]
  readonly update: (trail: Trail | undefined, facing: Quaternion) => void
}

function sparks(texture: Texture, color: string, opacity: number): InstancedMesh<PlaneGeometry, MeshBasicMaterial> {
  const material = new MeshBasicMaterial({ map: texture, color, opacity, transparent: true, blending: AdditiveBlending, depthWrite: false, depthTest: false })
  const mesh = new InstancedMesh(new PlaneGeometry(1, 1), material, MAX_SPARKS)
  mesh.frustumCulled = false
  mesh.renderOrder = 6
  return mesh
}

export function buildTrail(texture: Texture): TrailView {
  const core = sparks(texture, '#fff3cf', CORE_OPACITY)
  const halo = sparks(texture, '#ffb648', HALO_OPACITY)
  const matrix = new Matrix4()
  const place = new Vector3()
  const scale = new Vector3()
  return {
    meshes: [core, halo],
    update(trail, facing) {
      const points = trail?.points.slice(-MAX_SPARKS) ?? []
      const glow = trail?.glow ?? 0
      points.forEach((point, i) => {
        place.set(point.x, point.y, point.z)
        core.setMatrixAt(i, matrix.compose(place, facing, scale.setScalar(CORE)))
        halo.setMatrixAt(i, matrix.compose(place, facing, scale.setScalar(HALO)))
      })
      ;[core, halo].forEach((mesh) => {
        mesh.count = points.length
        mesh.visible = points.length > 0 && glow > 0.01
        mesh.instanceMatrix.needsUpdate = true
      })
      core.material.opacity = CORE_OPACITY * glow
      halo.material.opacity = HALO_OPACITY * glow
    },
  }
}
