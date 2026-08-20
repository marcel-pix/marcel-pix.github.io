import PixelParticles from './PixelParticles'
export default function Environment() { return <>
  <color attach="background" args={['#08060c']} /><fog attach="fog" args={['#08060c', 8, 18]} /><ambientLight intensity={.7} color="#d9c9ff" /><directionalLight position={[4, 7, 5]} intensity={2.1} color="#f4d8ff" /><pointLight position={[-4, 2, 2]} intensity={28} distance={10} color="#8f4cff" /><pointLight position={[4, 0, 3]} intensity={18} distance={9} color="#ff72bb" />
  <mesh position={[-3.8, 2.6, -2]}><icosahedronGeometry args={[.45, 0]} /><meshStandardMaterial color="#b472d1" emissive="#68307b" emissiveIntensity={1.2} wireframe /></mesh>
  <mesh position={[4.2, 2.8, -3]}><boxGeometry args={[.55,.55,.55]} /><meshStandardMaterial color="#f293c5" emissive="#7f315d" emissiveIntensity={1.2} /></mesh><PixelParticles />
  <gridHelper args={[30, 30, '#2b1736', '#17101d']} position={[0,-1.62,0]} />
 </> }
