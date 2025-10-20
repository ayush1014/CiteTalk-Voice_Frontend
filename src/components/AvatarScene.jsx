import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import { useStore } from '../store/useStore'
import Avatar from './Avatar'
import './AvatarScene.css'

function AvatarScene() {
  const { setAvatarReady } = useStore()
  const sceneRef = useRef()

  useEffect(() => {
    // Simulate avatar loading
    const timer = setTimeout(() => {
      setAvatarReady(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [setAvatarReady])

  return (
    <div className="avatar-scene" ref={sceneRef}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        
        {/* Environment */}
        <Environment preset="city" />
        
        {/* Avatar */}
        <Avatar />
        
        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={3}
          maxDistance={8}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
      
      <div className="scene-info">
        <p>🎮 Drag to rotate • Scroll to zoom</p>
      </div>
    </div>
  )
}

export default AvatarScene
