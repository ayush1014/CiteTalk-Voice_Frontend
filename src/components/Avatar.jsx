import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Torus, MeshDistortMaterial } from '@react-three/drei'
import { useStore } from '../store/useStore'

function Avatar() {
  const meshRef = useRef()
  const torusRef = useRef()
  const { isLoading } = useStore()

  // Animate the avatar
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1
      
      // Rotate when speaking/loading
      if (isLoading) {
        meshRef.current.rotation.y += delta * 0.5
      }
    }
    
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.2
      torusRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <group>
      {/* Main avatar sphere */}
      <Sphere ref={meshRef} args={[1, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#667eea"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.4}
          metalness={0.8}
        />
      </Sphere>
      
      {/* Decorative torus */}
      <Torus
        ref={torusRef}
        args={[1.5, 0.1, 16, 100]}
        position={[0, 0, 0]}
        rotation={[Math.PI / 4, 0, 0]}
      >
        <meshStandardMaterial
          color="#764ba2"
          emissive="#764ba2"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </Torus>
      
      {/* Eyes */}
      <Sphere args={[0.15, 32, 32]} position={[-0.3, 0.2, 0.8]}>
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </Sphere>
      <Sphere args={[0.15, 32, 32]} position={[0.3, 0.2, 0.8]}>
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </Sphere>
      
      {/* Pupils */}
      <Sphere args={[0.08, 32, 32]} position={[-0.3, 0.2, 0.9]}>
        <meshStandardMaterial color="#000000" />
      </Sphere>
      <Sphere args={[0.08, 32, 32]} position={[0.3, 0.2, 0.9]}>
        <meshStandardMaterial color="#000000" />
      </Sphere>
    </group>
  )
}

export default Avatar
