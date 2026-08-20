import { useMemo } from 'react'
export default function PixelParticles() {
  const blocks = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ p: [((i * 31) % 12) - 6, ((i * 19) % 8) - 2, -1 - (i % 4)] as [number, number, number], s: .04 + (i % 3) * .035 })), [])
  return <group>{blocks.map((b, i) => <mesh key={i} position={b.p} rotation={[0, i, 0]}><boxGeometry args={[b.s,b.s,b.s]} /><meshStandardMaterial color={i % 3 ? '#8e5eb1' : '#f0a7ff'} emissive={i % 3 ? '#442258' : '#9b4aa9'} emissiveIntensity={.8} /></mesh>)}</group>
}
