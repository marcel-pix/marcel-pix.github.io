export default function DeskSetup() { return <group position={[2.2, -.15, -.2]} name="desk-setup">
  <mesh position={[0, .45, 0]} castShadow><boxGeometry args={[3.5, .22, 1.45]} /><meshStandardMaterial color="#30253a" /></mesh>
  {[-1.42, 1.42].map(x => <mesh key={x} position={[x, -.5, 0]}><boxGeometry args={[.18, 1.8, .18]} /><meshStandardMaterial color="#17121d" /></mesh>)}
  <mesh position={[0, 1.65, -.15]}><boxGeometry args={[2.15, 1.3, .13]} /><meshStandardMaterial color="#17121d" /></mesh>
  <mesh position={[0, 1.65, -.075]}><boxGeometry args={[1.92, 1.08, .04]} /><meshStandardMaterial color="#be72dc" emissive="#6b2684" emissiveIntensity={.65} /></mesh>
  <mesh position={[0, .92, -.15]}><boxGeometry args={[.16, .55, .16]} /><meshStandardMaterial color="#17121d" /></mesh>
  <mesh position={[0, .65, .22]} rotation={[-.12, 0, 0]}><boxGeometry args={[1.25, .08, .42]} /><meshStandardMaterial color="#ddd2e3" /></mesh>
  <mesh position={[-2.05, -.2, -.15]}><boxGeometry args={[1.05, 1.75, .8]} /><meshStandardMaterial color="#231c2b" /></mesh>
  <mesh position={[-2.05, .72, -.15]}><boxGeometry args={[1.05, .22, .8]} /><meshStandardMaterial color="#5b3469" /></mesh>
 </group> }
