import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import Character from './Character'
import CameraRig from './CameraRig'
import DeskSetup from './DeskSetup'
import Environment from './Environment'
import { usePointerTracking } from '../hooks/usePointerTracking'
import { sceneState, type SceneSection } from './sceneState'

// Section-specific parent group position X (shifted far left to occupy left third of viewport)
const CHAR_X: Record<SceneSection, number> = {
  hero:          1.55,
  about:        -4.60,  // Visually places character at 28-32% viewport width with a small left margin
  capabilities: -4.40,  // Visually places desk scene at 30-38% viewport width on the left
  content:      -4.40,
}

// Section-specific parent group position Y
const CHAR_Y: Record<SceneSection, number> = {
  hero:          0,
  about:         0,      // Standing height
  capabilities: -0.65,   // Seated posture height
  content:      -0.65,
}

// Section-specific parent group rotation Y (subtle 3/4 pose facing rightward toward cards)
const CHAR_ROT_Y: Record<SceneSection, number> = {
  hero:          0,
  about:         0.32,   // ~18° turn facing the About Me card
  capabilities:  0.24,   // ~14° turn facing the What I Do card
  content:       0.24,
}

// Desk Y target per section (-5 = hidden below frame, -0.65 = visible at seated height)
const DESK_Y: Record<SceneSection, number> = {
  hero:          -5,
  about:         -5,
  capabilities:  -0.65,
  content:       -5,
}

const DAMP = 3.5

function World() {
  const pointer = usePointerTracking()
  const characterGroup = useRef<THREE.Group>(null)
  const deskGroup = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!characterGroup.current || !deskGroup.current) return

    const isMobile = window.innerWidth < 760
    const section  = sceneState.activeSection

    const targetX    = isMobile ? 0 : CHAR_X[section]
    const targetY    = CHAR_Y[section]
    const targetRotY = isMobile ? 0 : CHAR_ROT_Y[section]
    const targetDeskY = DESK_Y[section]

    // Damp parent character group position & subtle 3/4 rightward rotation
    characterGroup.current.position.x = THREE.MathUtils.damp(characterGroup.current.position.x, targetX, DAMP, delta)
    characterGroup.current.position.y = THREE.MathUtils.damp(characterGroup.current.position.y, targetY, DAMP, delta)
    characterGroup.current.rotation.y = THREE.MathUtils.damp(characterGroup.current.rotation.y, targetRotY, DAMP, delta)

    // Unified desk scene group: tracks position, Y height, and subtle 3/4 rightward rotation
    deskGroup.current.position.x = characterGroup.current.position.x
    deskGroup.current.position.y = THREE.MathUtils.damp(deskGroup.current.position.y, targetDeskY, DAMP, delta)
    deskGroup.current.rotation.y = characterGroup.current.rotation.y
    deskGroup.current.visible    = deskGroup.current.position.y > -4.8
  })

  return (
    <>
      <Environment />

      {/* Parent Standing / Seated Character Pose Group */}
      <group ref={characterGroup}>
        <Character pointer={pointer} />
      </group>

      {/* Parent Workstation Desk Scene Group */}
      <group ref={deskGroup} position={[0, -5, 0]}>
        <DeskSetup />
      </group>

      <CameraRig />
    </>
  )
}

export default function PortfolioScene({ onError }: { onError: () => void }) {
  let supported = true
  try {
    const canvas = document.createElement('canvas')
    supported = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    supported = false
  }
  if (!supported) { onError(); return null }

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.35, 7.4], fov: 42 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      shadows={false}
    >
      <World />
    </Canvas>
  )
}
