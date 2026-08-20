import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MutableRefObject } from 'react'
import type { PointerPosition } from '../hooks/usePointerTracking'
import { sceneState } from './sceneState'

type Props = {
  pointer: MutableRefObject<PointerPosition>
  mode?: 'standing' | 'seated'
}

// Polished Blocky Game Avatar Palette - All Opaque Materials
const skinColor = '#f2cdbe'
const blushColor = '#ee9ca8' // Cute soft pink blush
const hairColor = '#18121e'
const sweaterColor = '#f5efe6'
const sweaterPlum = '#6b387a'
const pantsColor = '#241d2b'
const shoeColor = '#ede4f3'
const shoeSoleColor = '#362940'
const eyeColor = '#140f1a' // Deep clean dark eye
const mouthColor = '#be5b6e'

export default function Character({ pointer, mode }: Props) {
  const root = useRef<THREE.Group>(null)
  const torso = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const leftArm = useRef<THREE.Group>(null)
  const rightArm = useRef<THREE.Group>(null)
  const leftThigh = useRef<THREE.Group>(null)
  const rightThigh = useRef<THREE.Group>(null)
  const leftKnee = useRef<THREE.Group>(null)
  const rightKnee = useRef<THREE.Group>(null)
  
  // Eye group refs for scaling during blink
  const leftEyeGroup = useRef<THREE.Group>(null)
  const rightEyeGroup = useRef<THREE.Group>(null)

  // Combined eye tracking group ref for synchronous micro-movement
  const eyesTrackingGroup = useRef<THREE.Group>(null)
  
  // Blink timing state stored in ref
  const blinkTimer = useRef({
    nextBlink: 2.5 + Math.random() * 3.5,
    isBlinking: false,
    blinkProgress: 0,
    doubleBlinkPending: false,
  })

  useFrame(({ clock }, delta) => {
    if (!root.current || !head.current || !torso.current) return
    const time = clock.elapsedTime
    const rawPx = pointer.current.enabled ? pointer.current.x : 0
    const rawPy = pointer.current.enabled ? pointer.current.y : 0
    const section = sceneState.activeSection
    const activeMode = mode || (section === 'capabilities' || section === 'content' ? 'seated' : 'standing')

    // 1. Subtle Local Head/Torso Cursor Follow (Applied as small relative offset)
    const targetTorsoY = THREE.MathUtils.clamp(rawPx * 0.035, -0.035, 0.035)
    torso.current.rotation.y = THREE.MathUtils.damp(torso.current.rotation.y, targetTorsoY, 3, delta)
    
    const targetHeadY = THREE.MathUtils.clamp(rawPx * 0.14, -0.14, 0.14)
    const targetHeadX = THREE.MathUtils.clamp(-rawPy * 0.07, -0.07, 0.07)
    
    const idleHeadY = Math.sin(time * 0.7) * 0.012
    const idleHeadX = Math.cos(time * 0.8) * 0.006
    
    head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, targetHeadY + idleHeadY, 5, delta)
    head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, targetHeadX + idleHeadX, 5, delta)

    // 2. Arm Poses (Standing vs Seated Keyboard Typing)
    if (leftArm.current && rightArm.current) {
      let targetRotL: [number, number, number] = [0, 0, -0.06]
      let targetRotR: [number, number, number] = [0, 0, 0.06]
      let typeOffsetL = 0
      let typeOffsetR = 0

      if (activeMode === 'seated') {
        targetRotL = [-0.68, 0.24, -0.14]
        targetRotR = [-0.68, -0.24, 0.14]
        typeOffsetL = Math.sin(time * 6) * 0.035
        typeOffsetR = Math.cos(time * 6.5) * 0.035
      } else if (section === 'about') {
        targetRotL = [0.10, 0.15, -0.08]
        targetRotR = [0.12, -0.15, 0.08]
      }

      leftArm.current.rotation.x = THREE.MathUtils.damp(leftArm.current.rotation.x, targetRotL[0] + typeOffsetL, 4, delta)
      leftArm.current.rotation.y = THREE.MathUtils.damp(leftArm.current.rotation.y, targetRotL[1], 4, delta)
      leftArm.current.rotation.z = THREE.MathUtils.damp(leftArm.current.rotation.z, targetRotL[2], 4, delta)

      rightArm.current.rotation.x = THREE.MathUtils.damp(rightArm.current.rotation.x, targetRotR[0] + typeOffsetR, 4, delta)
      rightArm.current.rotation.y = THREE.MathUtils.damp(rightArm.current.rotation.y, targetRotR[1], 4, delta)
      rightArm.current.rotation.z = THREE.MathUtils.damp(rightArm.current.rotation.z, targetRotR[2], 4, delta)
    }

    // 3. Seated vs Standing Leg Articulation (Hip & Knee Joint Rotation)
    if (leftThigh.current && rightThigh.current && leftKnee.current && rightKnee.current) {
      const targetThighRotX = activeMode === 'seated' ? -Math.PI / 2 : 0
      const targetKneeRotX  = activeMode === 'seated' ? Math.PI / 2 : 0

      leftThigh.current.rotation.x = THREE.MathUtils.damp(leftThigh.current.rotation.x, targetThighRotX, 4, delta)
      rightThigh.current.rotation.x = THREE.MathUtils.damp(rightThigh.current.rotation.x, targetThighRotX, 4, delta)

      leftKnee.current.rotation.x = THREE.MathUtils.damp(leftKnee.current.rotation.x, targetKneeRotX, 4, delta)
      rightKnee.current.rotation.x = THREE.MathUtils.damp(rightKnee.current.rotation.x, targetKneeRotX, 4, delta)
    }
    
    // 4. Micro Eye Tracking
    const targetShiftX = THREE.MathUtils.clamp(rawPx * 0.005, -0.004, 0.004)
    const targetShiftY = THREE.MathUtils.clamp(rawPy * 0.004, -0.003, 0.003)

    if (eyesTrackingGroup.current) {
      eyesTrackingGroup.current.position.x = THREE.MathUtils.damp(eyesTrackingGroup.current.position.x, targetShiftX, 14, delta)
      eyesTrackingGroup.current.position.y = THREE.MathUtils.damp(eyesTrackingGroup.current.position.y, targetShiftY, 14, delta)
    }

    // 5. Blinking via Eye Vertical Compression
    const b = blinkTimer.current
    b.nextBlink -= delta
    if (b.nextBlink <= 0 && !b.isBlinking) {
      b.isBlinking = true
      b.blinkProgress = 0
    }

    if (b.isBlinking) {
      b.blinkProgress += delta * 15
      if (b.blinkProgress >= Math.PI) {
        b.isBlinking = false
        b.blinkProgress = 0
        if (b.doubleBlinkPending) {
          b.doubleBlinkPending = false
          b.nextBlink = 0.15
        } else {
          if (Math.random() < 0.2) {
            b.doubleBlinkPending = true
            b.nextBlink = 0.12
          } else {
            b.nextBlink = 3 + Math.random() * 4
          }
        }
      }
    }

    const blinkFactor = b.isBlinking ? Math.sin(b.blinkProgress) : 0
    const eyeScaleY = Math.max(1 - blinkFactor * 0.92, 0.08)

    if (leftEyeGroup.current && rightEyeGroup.current) {
      leftEyeGroup.current.scale.y = eyeScaleY
      rightEyeGroup.current.scale.y = eyeScaleY
    }

    // 6. Idle Breathing
    const breathingCycle = Math.sin(time * 1.2)
    root.current.position.y = breathingCycle * 0.007
    torso.current.position.y = 1.15 + breathingCycle * 0.003
    torso.current.scale.y = 1 + breathingCycle * 0.003
  })

  return (
    <group ref={root} name="procedural-character">
      {/* --- TORSO & BODY --- */}
      <group ref={torso} position={[0, 1.15, 0]}>
        {/* Sweater Torso Block */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.42, 1.55, 0.76]} />
          <meshStandardMaterial color={sweaterColor} roughness={0.7} />
        </mesh>

        {/* Chest Accent Square */}
        <mesh position={[0, 0.32, 0.395]}>
          <boxGeometry args={[0.62, 0.45, 0.04]} />
          <meshStandardMaterial color={sweaterPlum} roughness={0.65} />
        </mesh>

        {/* Neck Accent Collar Ring */}
        <mesh position={[0, 0.78, 0]}>
          <boxGeometry args={[0.56, 0.16, 0.48]} />
          <meshStandardMaterial color={sweaterPlum} roughness={0.65} />
        </mesh>

        {/* Left Arm Assembly (Pivot at Shoulder) */}
        <group ref={leftArm} position={[-0.85, 0.55, 0]}>
          <mesh position={[0, -0.60, 0]} castShadow>
            <boxGeometry args={[0.38, 1.48, 0.40]} />
            <meshStandardMaterial color={sweaterColor} roughness={0.7} />
          </mesh>
          <mesh position={[-0.03, -1.40, 0]}>
            <boxGeometry args={[0.34, 0.25, 0.36]} />
            <meshStandardMaterial color={skinColor} roughness={0.6} />
          </mesh>
        </group>

        {/* Right Arm Assembly (Pivot at Shoulder) */}
        <group ref={rightArm} position={[0.85, 0.55, 0]}>
          <mesh position={[0, -0.60, 0]} castShadow>
            <boxGeometry args={[0.38, 1.48, 0.40]} />
            <meshStandardMaterial color={sweaterColor} roughness={0.7} />
          </mesh>
          <mesh position={[0.03, -1.40, 0]}>
            <boxGeometry args={[0.34, 0.25, 0.36]} />
            <meshStandardMaterial color={skinColor} roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* --- NECK BLOCK --- */}
      <mesh position={[0, 1.88, 0]}>
        <boxGeometry args={[0.34, 0.36, 0.34]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* --- HEAD & FACE --- */}
      <group position={[0, 2.58, 0]} ref={head}>
        <mesh castShadow>
          <boxGeometry args={[1.26, 1.30, 1.08]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>

        {/* Cute Rosy Pink Blush Cheeks */}
        <mesh position={[-0.28, -0.06, 0.543]}>
          <boxGeometry args={[0.16, 0.07, 0.008]} />
          <meshStandardMaterial color={blushColor} roughness={0.7} />
        </mesh>
        <mesh position={[0.28, -0.06, 0.543]}>
          <boxGeometry args={[0.16, 0.07, 0.008]} />
          <meshStandardMaterial color={blushColor} roughness={0.7} />
        </mesh>

        {/* Mouth Line */}
        <mesh position={[0, -0.16, 0.545]}>
          <boxGeometry args={[0.16, 0.03, 0.008]} />
          <meshStandardMaterial color={mouthColor} roughness={0.5} />
        </mesh>

        {/* Eyebrows */}
        <mesh position={[-0.22, 0.20, 0.552]}>
          <boxGeometry args={[0.13, 0.026, 0.008]} />
          <meshStandardMaterial color={hairColor} roughness={0.6} />
        </mesh>
        <mesh position={[0.22, 0.20, 0.552]}>
          <boxGeometry args={[0.13, 0.026, 0.008]} />
          <meshStandardMaterial color={hairColor} roughness={0.6} />
        </mesh>

        {/* Eyes Tracking Assembly */}
        <group ref={eyesTrackingGroup} position={[0, 0, 0]}>
          <group ref={leftEyeGroup} position={[-0.22, 0.06, 0.548]}>
            <mesh>
              <boxGeometry args={[0.09, 0.14, 0.008]} />
              <meshStandardMaterial color={eyeColor} roughness={0.3} />
            </mesh>
            <mesh position={[0.02, 0.03, 0.008]}>
              <boxGeometry args={[0.03, 0.03, 0.005]} />
              <meshStandardMaterial color="#ffffff" roughness={0.1} />
            </mesh>
          </group>

          <group ref={rightEyeGroup} position={[0.22, 0.06, 0.548]}>
            <mesh>
              <boxGeometry args={[0.09, 0.14, 0.008]} />
              <meshStandardMaterial color={eyeColor} roughness={0.3} />
            </mesh>
            <mesh position={[0.02, 0.03, 0.008]}>
              <boxGeometry args={[0.03, 0.03, 0.005]} />
              <meshStandardMaterial color="#ffffff" roughness={0.1} />
            </mesh>
          </group>
        </group>

        {/* Hair Group */}
        <group name="hair-assembly">
          <mesh position={[0, 0.68, -0.02]}>
            <boxGeometry args={[1.32, 0.30, 1.16]} />
            <meshStandardMaterial color={hairColor} roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.54, 0.52]}>
            <boxGeometry args={[1.20, 0.24, 0.12]} />
            <meshStandardMaterial color={hairColor} roughness={0.65} />
          </mesh>
          <mesh position={[-0.68, -0.02, -0.02]}>
            <boxGeometry args={[0.16, 1.10, 1.04]} />
            <meshStandardMaterial color={hairColor} roughness={0.65} />
          </mesh>
          <mesh position={[0.68, -0.02, -0.02]}>
            <boxGeometry args={[0.16, 1.10, 1.04]} />
            <meshStandardMaterial color={hairColor} roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.02, -0.56]}>
            <boxGeometry args={[1.30, 1.10, 0.18]} />
            <meshStandardMaterial color={hairColor} roughness={0.65} />
          </mesh>
        </group>
      </group>

      {/* --- LEGS & ARTICULATION (Hip & Knee Pivots) --- */}
      <group position={[0, 0.35, 0]}>
        {/* Left Leg Assembly */}
        <group ref={leftThigh} position={[-0.40, 0, 0]}>
          {/* Thigh (Upper Leg) */}
          <mesh position={[0, -0.36, 0]} castShadow>
            <boxGeometry args={[0.46, 0.72, 0.46]} />
            <meshStandardMaterial color={pantsColor} roughness={0.7} />
          </mesh>

          {/* Knee Pivot & Shin (Lower Leg) */}
          <group ref={leftKnee} position={[0, -0.72, 0]}>
            <mesh position={[0, -0.34, 0]} castShadow>
              <boxGeometry args={[0.44, 0.68, 0.44]} />
              <meshStandardMaterial color={pantsColor} roughness={0.7} />
            </mesh>
            {/* Left Shoe */}
            <mesh position={[0, -0.76, 0.12]}>
              <boxGeometry args={[0.48, 0.22, 0.72]} />
              <meshStandardMaterial color={shoeColor} roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.88, 0.12]}>
              <boxGeometry args={[0.50, 0.08, 0.74]} />
              <meshStandardMaterial color={shoeSoleColor} roughness={0.7} />
            </mesh>
          </group>
        </group>

        {/* Right Leg Assembly */}
        <group ref={rightThigh} position={[0.40, 0, 0]}>
          {/* Thigh (Upper Leg) */}
          <mesh position={[0, -0.36, 0]} castShadow>
            <boxGeometry args={[0.46, 0.72, 0.46]} />
            <meshStandardMaterial color={pantsColor} roughness={0.7} />
          </mesh>

          {/* Knee Pivot & Shin (Lower Leg) */}
          <group ref={rightKnee} position={[0, -0.72, 0]}>
            <mesh position={[0, -0.34, 0]} castShadow>
              <boxGeometry args={[0.44, 0.68, 0.44]} />
              <meshStandardMaterial color={pantsColor} roughness={0.7} />
            </mesh>
            {/* Right Shoe */}
            <mesh position={[0, -0.76, 0.12]}>
              <boxGeometry args={[0.48, 0.22, 0.72]} />
              <meshStandardMaterial color={shoeColor} roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.88, 0.12]}>
              <boxGeometry args={[0.50, 0.08, 0.74]} />
              <meshStandardMaterial color={shoeSoleColor} roughness={0.7} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}
