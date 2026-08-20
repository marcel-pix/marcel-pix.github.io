import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState, type SceneSection } from './sceneState'

type CamTarget = {
  pos:    [number, number, number]
  lookAt: [number, number, number]
}

// ── Per-section camera targets ───────────────────────────────────────────────
// hero:         standard intro framing, character right-of-centre, full body
// about:        portrait 3/4 framing — standing character at -4.60, camera at -1.40
//               framing character at ~28-32% viewport width with a small left margin
// capabilities: medium 3/4 seated framing — seated desk scene at -4.40, camera at -1.40
//               framing desk scene at ~30-38% viewport width on the left
// content:      camera pulls back as page transitions to flat content sections
const TARGETS: Record<SceneSection, CamTarget> = {
  hero:         { pos: [-0.15, 1.40,  6.8], lookAt: [ 0.55, 2.05, 0] },
  about:        { pos: [-1.40, 2.45,  6.6], lookAt: [-2.40, 2.35, 0] },
  capabilities: { pos: [-1.40, 1.40,  7.6], lookAt: [-2.20, 0.90, 0] },
  content:      { pos: [-0.90, 0.70, 11.5], lookAt: [ 0.00, 0.50, 0] },
}

const DAMP = 3.5

export default function CameraRig() {
  const lookAt = useRef(new THREE.Vector3(0.55, 2.05, 0))

  useFrame(({ camera }, delta) => {
    const t = TARGETS[sceneState.activeSection]

    camera.position.x = THREE.MathUtils.damp(camera.position.x, t.pos[0], DAMP, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, t.pos[1], DAMP, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, t.pos[2], DAMP, delta)

    lookAt.current.x = THREE.MathUtils.damp(lookAt.current.x, t.lookAt[0], DAMP, delta)
    lookAt.current.y = THREE.MathUtils.damp(lookAt.current.y, t.lookAt[1], DAMP, delta)
    lookAt.current.z = THREE.MathUtils.damp(lookAt.current.z, t.lookAt[2], DAMP, delta)

    camera.lookAt(lookAt.current)
  })

  return null
}
