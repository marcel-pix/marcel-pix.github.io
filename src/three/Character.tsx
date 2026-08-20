import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MutableRefObject } from 'react'
import type { PointerPosition } from '../hooks/usePointerTracking'

type Props = { pointer: MutableRefObject<PointerPosition> }
const skin = '#c98f78', hair = '#17101e', cream = '#e8deca', plum = '#5f3271'

export default function Character({ pointer }: Props) {
  const root = useRef<THREE.Group>(null); const head = useRef<THREE.Group>(null); const leftEye = useRef<THREE.Mesh>(null); const rightEye = useRef<THREE.Mesh>(null)
  const [blinkOffset] = useState(() => Math.random() * 3)
  useFrame(({ clock }, delta) => {
    if (!root.current || !head.current || !leftEye.current || !rightEye.current) return
    const time = clock.elapsedTime; const px = pointer.current.enabled ? pointer.current.x : 0; const py = pointer.current.enabled ? pointer.current.y : 0
    head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, px * .22, 5, delta)
    head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -py * .12, 5, delta)
    const eyeX = THREE.MathUtils.clamp(px * .09, -.085, .085); const eyeY = THREE.MathUtils.clamp(py * .06, -.05, .05)
    leftEye.current.position.x = THREE.MathUtils.damp(leftEye.current.position.x, -.245 + eyeX, 12, delta); rightEye.current.position.x = THREE.MathUtils.damp(rightEye.current.position.x, .245 + eyeX, 12, delta)
    leftEye.current.position.y = THREE.MathUtils.damp(leftEye.current.position.y, .06 + eyeY, 12, delta); rightEye.current.position.y = THREE.MathUtils.damp(rightEye.current.position.y, .06 + eyeY, 12, delta)
    const blinkPhase = (time + blinkOffset) % 5.2; const blink = blinkPhase > 5 ? .08 : 1
    leftEye.current.scale.y = blink; rightEye.current.scale.y = blink
    root.current.position.y = Math.sin(time * 1.05) * .025; root.current.rotation.z = Math.sin(time * .55) * .008
    root.current.scale.y = 1 + Math.sin(time * 1.15) * .004
  })
  return <group ref={root} name="procedural-character">
    <group position={[0, 2.55, 0]} ref={head}>
      <mesh castShadow><boxGeometry args={[1.35, 1.42, 1.18]} /><meshStandardMaterial color={skin} roughness={.8} /></mesh>
      <mesh position={[0, .55, -.05]}><boxGeometry args={[1.48, .42, 1.34]} /><meshStandardMaterial color={hair} /></mesh>
      <mesh position={[-.61, .03, -.02]}><boxGeometry args={[.25, 1.32, 1.25]} /><meshStandardMaterial color={hair} /></mesh>
      <mesh position={[.61, .03, -.02]}><boxGeometry args={[.25, 1.32, 1.25]} /><meshStandardMaterial color={hair} /></mesh>
      <mesh position={[0, .18, -.62]}><boxGeometry args={[1.25, .48, .18]} /><meshStandardMaterial color={hair} /></mesh>
      <mesh ref={leftEye} position={[-.245, .06, .607]}><boxGeometry args={[.11, .12, .055]} /><meshStandardMaterial color="#1a1320" /></mesh>
      <mesh ref={rightEye} position={[.245, .06, .607]}><boxGeometry args={[.11, .12, .055]} /><meshStandardMaterial color="#1a1320" /></mesh>
      <mesh position={[0, -.35, .615]}><boxGeometry args={[.25, .055, .045]} /><meshStandardMaterial color="#743e4d" /></mesh>
    </group>
    <mesh position={[0, 1.05, 0]} castShadow><boxGeometry args={[1.62, 1.85, .85]} /><meshStandardMaterial color={cream} roughness={.9} /></mesh>
    <mesh position={[0, 1.35, .44]}><boxGeometry args={[.7, .5, .04]} /><meshStandardMaterial color={plum} /></mesh>
    <mesh position={[-1, 1.05, 0]} rotation={[0, 0, -.08]} castShadow><boxGeometry args={[.38, 1.8, .42]} /><meshStandardMaterial color={cream} /></mesh>
    <mesh position={[1, 1.05, 0]} rotation={[0, 0, .08]} castShadow><boxGeometry args={[.38, 1.8, .42]} /><meshStandardMaterial color={cream} /></mesh>
    <mesh position={[-.45, -.42, 0]} castShadow><boxGeometry args={[.55, 1.95, .58]} /><meshStandardMaterial color="#292433" /></mesh>
    <mesh position={[.45, -.42, 0]} castShadow><boxGeometry args={[.55, 1.95, .58]} /><meshStandardMaterial color="#292433" /></mesh>
    <mesh position={[-.45, -1.48, .12]}><boxGeometry args={[.65, .25, .95]} /><meshStandardMaterial color="#111016" /></mesh>
    <mesh position={[.45, -1.48, .12]}><boxGeometry args={[.65, .25, .95]} /><meshStandardMaterial color="#111016" /></mesh>
  </group>
}
