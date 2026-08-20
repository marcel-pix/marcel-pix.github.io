// Stylized Workstation Desk Setup for What I Do / Capabilities scene.
// Features a visible blocky office chair, desk at waist height, and laptop facing the character.
export default function DeskSetup() {
  return (
    <group name="desk-setup">

      {/* ── 1. VISIBLE WORKSTATION CHAIR (Under Hips / Behind Torso) ────── */}
      <group name="chair" position={[0, 0, 0]}>
        {/* Chair Seat Cushion (Under Hips) */}
        <mesh position={[0, 0.35, -0.02]} castShadow>
          <boxGeometry args={[1.12, 0.12, 1.02]} />
          <meshStandardMaterial color="#1e1628" roughness={0.7} />
        </mesh>
        {/* Seat Cushion Accent Rim */}
        <mesh position={[0, 0.41, -0.02]}>
          <boxGeometry args={[1.04, 0.04, 0.94]} />
          <meshStandardMaterial color="#6b387a" roughness={0.6} />
        </mesh>

        {/* Chair Backrest (Behind Torso) */}
        <mesh position={[0, 0.98, -0.46]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.96, 0.98, 0.14]} />
          <meshStandardMaterial color="#1e1628" roughness={0.7} />
        </mesh>
        {/* Inner Backrest Cushion Accent */}
        <mesh position={[0, 0.98, -0.38]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.82, 0.84, 0.05]} />
          <meshStandardMaterial color="#6b387a" roughness={0.6} />
        </mesh>

        {/* Armrests */}
        <mesh position={[-0.56, 0.65, -0.05]}>
          <boxGeometry args={[0.09, 0.32, 0.52]} />
          <meshStandardMaterial color="#140f1a" roughness={0.8} />
        </mesh>
        <mesh position={[0.56, 0.65, -0.05]}>
          <boxGeometry args={[0.09, 0.32, 0.52]} />
          <meshStandardMaterial color="#140f1a" roughness={0.8} />
        </mesh>

        {/* Chair Base Stem & Star Legs */}
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.30, 12]} />
          <meshStandardMaterial color="#140f1a" roughness={0.8} />
        </mesh>
        {[-0.34, 0.34].map((x) => (
          <mesh key={x} position={[x, 0.03, 0]}>
            <boxGeometry args={[0.84, 0.07, 0.14]} />
            <meshStandardMaterial color="#140f1a" roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* ── 2. DESK TABLE (Waist / Lower Chest Level) ───────────────────── */}
      <group name="desk" position={[0, 0, 0]}>
        {/* Main Desk Surface Top at Y=0.46 */}
        <mesh position={[0, 0.46, 0.62]} castShadow>
          <boxGeometry args={[2.20, 0.08, 0.85]} />
          <meshStandardMaterial color="#2c1d38" roughness={0.5} />
        </mesh>
        {/* Front Edge Accent Trim */}
        <mesh position={[0, 0.41, 1.03]}>
          <boxGeometry args={[2.20, 0.09, 0.06]} />
          <meshStandardMaterial color="#543264" roughness={0.5} />
        </mesh>

        {/* Left Desk Legs */}
        <mesh position={[-0.98, -0.10, 0.62]}>
          <boxGeometry args={[0.12, 1.04, 0.75]} />
          <meshStandardMaterial color="#150f1d" roughness={0.8} />
        </mesh>
        {/* Right Desk Legs */}
        <mesh position={[0.98, -0.10, 0.62]}>
          <boxGeometry args={[0.12, 1.04, 0.75]} />
          <meshStandardMaterial color="#150f1d" roughness={0.8} />
        </mesh>
      </group>

      {/* ── 3. LAPTOP FACING THE CHARACTER ──────────────────────────────── */}
      {/* Rotated Y = Math.PI - 0.15 (~165°) so screen & keyboard face the character */}
      {/* Camera sees the sleek metallic back lid & 3/4 laptop profile */}
      <group name="laptop" position={[0.05, 0.50, 0.58]} rotation={[0, Math.PI - 0.15, 0]}>
        {/* Silver Laptop Base (Horizontal on Desk Surface) */}
        <mesh position={[0, 0.02, 0.10]} castShadow>
          <boxGeometry args={[1.05, 0.04, 0.62]} />
          <meshStandardMaterial color="#dcd4e8" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Keyboard Deck Recess */}
        <mesh position={[0, 0.042, 0.02]}>
          <boxGeometry args={[0.92, 0.006, 0.36]} />
          <meshStandardMaterial color="#140d1e" roughness={0.6} />
        </mesh>

        {/* Key Caps Block */}
        <mesh position={[0, 0.048, 0.02]}>
          <boxGeometry args={[0.86, 0.010, 0.30]} />
          <meshStandardMaterial color="#f0e6ff" roughness={0.3} />
        </mesh>

        {/* Trackpad */}
        <mesh position={[0, 0.042, 0.28]}>
          <boxGeometry args={[0.26, 0.006, 0.16]} />
          <meshStandardMaterial color="#352646" roughness={0.3} />
        </mesh>

        {/* Laptop Screen Back Outer Lid (Camera sees this sleek metallic surface) */}
        <mesh position={[0, 0.34, -0.20]} rotation={[-0.28, 0, 0]} castShadow>
          <boxGeometry args={[1.05, 0.65, 0.04]} />
          <meshStandardMaterial color="#dcd4e8" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Dark Inner Screen Bezel (Faces Character) */}
        <mesh position={[0, 0.34, -0.17]} rotation={[-0.28, 0, 0]}>
          <boxGeometry args={[0.98, 0.59, 0.02]} />
          <meshStandardMaterial color="#120c1a" roughness={0.4} />
        </mesh>

        {/* Glowing Code Screen Display (Faces Character's eyes) */}
        <mesh position={[0, 0.34, -0.15]} rotation={[-0.28, 0, 0]}>
          <boxGeometry args={[0.90, 0.52, 0.015]} />
          <meshStandardMaterial
            color="#e89aff"
            emissive="#a836d8"
            emissiveIntensity={1.4}
            roughness={0.1}
          />
        </mesh>

        {/* Code Lines Overlay (Faces Character) */}
        <mesh position={[0, 0.34, -0.13]} rotation={[-0.28, 0, 0]}>
          <boxGeometry args={[0.78, 0.40, 0.01]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.8}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* ── 4. ACCESSORIES ────────────────────────────────────────────── */}
      {/* Coffee Mug */}
      <group position={[-0.68, 0.50, 0.60]}>
        <mesh position={[0, 0.10, 0]}>
          <cylinderGeometry args={[0.08, 0.07, 0.20, 12]} />
          <meshStandardMaterial color="#6b387a" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.03, 12]} />
          <meshStandardMaterial color="#1a1222" roughness={0.8} />
        </mesh>
      </group>

      {/* Ambient Screen Light casting glow onto Character's face */}
      <pointLight
        position={[0.05, 0.85, 0.40]}
        color="#e082ff"
        intensity={0.7}
        distance={2.8}
        decay={2}
      />
    </group>
  )
}
