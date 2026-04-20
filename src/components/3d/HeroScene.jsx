import { memo, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MathUtils } from 'three'

const seededValue = (seed) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

const ParticleCloud = memo(function ParticleCloud() {
  const positions = useMemo(() => {
    const points = new Float32Array(900 * 3)

    for (let index = 0; index < 900; index += 1) {
      const radialSeed = seededValue(index * 3 + 1)
      const thetaSeed = seededValue(index * 3 + 2)
      const phiSeed = seededValue(index * 3 + 3)

      const radius = 2 + radialSeed * 2.8
      const theta = thetaSeed * Math.PI * 2
      const phi = Math.acos(2 * phiSeed - 1)

      points[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      points[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      points[index * 3 + 2] = radius * Math.cos(phi)
    }

    return points
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#79ffe0"
        size={0.024}
        transparent
        opacity={0.42}
        depthWrite={false}
      />
    </points>
  )
})

const MorphingCore = memo(function MorphingCore({ reducedMotion }) {
  const meshRef = useRef(null)
  const ringRef = useRef(null)

  useFrame(({ clock, mouse }) => {
    if (!meshRef.current || !ringRef.current) {
      return
    }

    const elapsed = clock.getElapsedTime()
    const pointerX = reducedMotion ? 0 : mouse.x
    const pointerY = reducedMotion ? 0 : mouse.y

    meshRef.current.rotation.y = elapsed * 0.33 + pointerX * 0.45
    meshRef.current.rotation.x = elapsed * 0.21 + pointerY * 0.26
    meshRef.current.position.x = MathUtils.lerp(
      meshRef.current.position.x,
      pointerX * 0.42,
      0.06,
    )
    meshRef.current.position.y = MathUtils.lerp(
      meshRef.current.position.y,
      pointerY * 0.28,
      0.06,
    )

    ringRef.current.rotation.z = elapsed * 0.18
    ringRef.current.rotation.x = elapsed * 0.16
  })

  return (
    <group>
      <Float speed={reducedMotion ? 0 : 1.15} rotationIntensity={0.35} floatIntensity={0.7}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.05, 20]} />
          <meshPhysicalMaterial
            color="#7cf5e3"
            metalness={0.62}
            roughness={0.18}
            transmission={0.36}
            thickness={0.85}
            emissive="#2de4d2"
            emissiveIntensity={0.28}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef}>
        <torusGeometry args={[1.65, 0.04, 28, 180]} />
        <meshStandardMaterial
          color="#f2bf74"
          emissive="#f2bf74"
          emissiveIntensity={0.42}
          transparent
          opacity={0.88}
        />
      </mesh>
    </group>
  )
})

function HeroScene({ reducedMotion = false }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 4.3], fov: 48 }}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      }}
      frameloop={reducedMotion ? 'demand' : 'always'}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 4]} intensity={1.2} color="#c8fff7" />
      <pointLight position={[-4, -1, 3]} intensity={1} color="#f4c07d" />
      <MorphingCore reducedMotion={reducedMotion} />
      <ParticleCloud />
    </Canvas>
  )
}

export default memo(HeroScene)