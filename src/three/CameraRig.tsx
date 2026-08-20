import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
export default function CameraRig() {
  useFrame(({ camera }, delta) => {
    const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1); const p = scrollY / max
    const isMobile = innerWidth < 760; let target: [number, number, number]
    if (p < .18) target = isMobile ? [0, 1.3, 8.8] : [-.15, 1.35, 7.4]
    else if (p < .34) target = isMobile ? [1, .8, 10.2] : [1.6, .9, 8.7]
    else target = isMobile ? [-.2, .8, 12.5] : [-1.1, .65, 11.2]
    camera.position.x = THREE.MathUtils.damp(camera.position.x, target[0], 3, delta); camera.position.y = THREE.MathUtils.damp(camera.position.y, target[1], 3, delta); camera.position.z = THREE.MathUtils.damp(camera.position.z, target[2], 3, delta); camera.lookAt(0, .7, 0)
  })
  return null
}
