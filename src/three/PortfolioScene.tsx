import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import Character from './Character'
import CameraRig from './CameraRig'
import DeskSetup from './DeskSetup'
import Environment from './Environment'
import { usePointerTracking } from '../hooks/usePointerTracking'

function World() {
  const pointer = usePointerTracking(); const world = useRef<THREE.Group>(null); const desk = useRef<THREE.Group>(null)
  useFrame((_, delta) => { if (!world.current || !desk.current) return; const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1); const p = scrollY / max; const x = p < .16 ? 1.55 : p < .34 ? -1.6 : -2.25; world.current.position.x = THREE.MathUtils.damp(world.current.position.x, innerWidth < 760 ? 0 : x, 3, delta); desk.current.position.y = THREE.MathUtils.damp(desk.current.position.y, p > .29 ? 0 : -5, 3, delta); desk.current.visible = p > .22 })
  return <><Environment /><group ref={world}><Character pointer={pointer} /></group><group ref={desk} position={[0,-5,0]}><DeskSetup /></group><CameraRig /></>
}
export default function PortfolioScene({ onError }: { onError: () => void }) {
  let supported = true
  try { const canvas = document.createElement('canvas'); supported = !!(canvas.getContext('webgl2') || canvas.getContext('webgl')) } catch { supported = false }
  if (!supported) { onError(); return null }
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.35, 7.4], fov: 42 }} gl={{ antialias: true, powerPreference: 'high-performance' }} shadows={false}><World /></Canvas>
}
