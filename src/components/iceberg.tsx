"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

export default function Iceberg() {
  const topRef = useRef<THREE.Mesh>(null)
  const bottomRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (topRef.current) {
      topRef.current.rotation.y = time * 0.1
      topRef.current.position.y = Math.sin(time * 0.5) * 0.1
    }

    if (bottomRef.current) {
      bottomRef.current.rotation.y = time * 0.08
      bottomRef.current.position.y = -2 + Math.sin(time * 0.5) * 0.1
    }
  })

  return (
    <group>
      {/* Top part (visible web) */}
      <mesh ref={topRef} position={[0, 0.5, 0]}>
        <coneGeometry args={[2.2, 2.6, 6]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Solid top part */}
      <mesh position={[0, 0.5, 0]}>
        <coneGeometry args={[2.1, 2.5, 6]} />
        <meshStandardMaterial color="#003355" transparent opacity={0.3} />
      </mesh>

      {/* Bottom part (deep web) */}
      <mesh ref={bottomRef} position={[0, -2, 0]}>
        <coneGeometry args={[3.0, 4.5, 6]} />
        <meshStandardMaterial
          color="#0088ff"
          emissive="#0088ff"
          emissiveIntensity={0.2}
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Solid bottom part */}
      <mesh position={[0, -2, 0]}>
        <coneGeometry args={[2.9, 4.4, 6]} />
        <meshStandardMaterial color="#001a33" transparent opacity={0.2} />
      </mesh>

      {/* Connection lines */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2
        const x1 = Math.cos(angle) * 2.2
        const z1 = Math.sin(angle) * 2.2
        const x2 = Math.cos(angle) * 3.0
        const z2 = Math.sin(angle) * 3.0

        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([x1, -0.5, z1, x2, -4, z2])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#00d4ff" transparent opacity={0.3} />
          </line>
        )
      })}

      {/* Particles around iceberg */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={100}
            array={new Float32Array(Array.from({ length: 300 }, () => (Math.random() - 0.5) * 10))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#00d4ff" transparent opacity={0.6} sizeAttenuation />
      </points>
    </group>
  )
}
