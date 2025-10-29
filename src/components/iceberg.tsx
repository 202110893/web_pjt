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
      {/* Top part (visible web) - 이글루 스타일 - 넓고 낮게 */}
      <mesh ref={topRef} position={[0, 1.0, 0]}>
        <coneGeometry args={[3.0, 1.2, 8]} />
        <meshStandardMaterial
          color="#87CEEB"
          metalness={0.1}
          roughness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Top part inner glow */}
      <mesh position={[0, 1.0001, 0]}>
        <coneGeometry args={[2.9, 1.2, 8]} />
        <meshStandardMaterial
          color="#B0E0E6"
          emissive="#B0E0E6"
          emissiveIntensity={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Bottom part (deep web) - 이글루 스타일 - 상하반전 - 예전 크기 */}
      <mesh ref={bottomRef} position={[0, -2, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[3.0, 3.0, 8]} />
        <meshStandardMaterial
          color="#4682B4"
          metalness={0.2}
          roughness={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Bottom part inner glow - 상하반전 - 예전 크기 */}
      <mesh position={[0, -2, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[2.8, 2.8, 8]} />
        <meshStandardMaterial
          color="#5F9EA0"
          emissive="#5F9EA0"
          emissiveIntensity={0.2}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Connection lines - 부드러운 연결 */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i / 8) * Math.PI * 2
        const x1 = Math.cos(angle) * 3.0
        const z1 = Math.sin(angle) * 3.0
        const x2 = Math.cos(angle) * 3.0
        const z2 = Math.sin(angle) * 3.0

        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([x1, 0.0, z1, x2, -3.5, z2])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#87CEEB" transparent opacity={0.4} />
          </line>
        )
      })}

      {/* 물 표면선 */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([-5, 0, -5, 5, 0, 5])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#87CEEB" transparent opacity={0.6} />
      </line>

      {/* Snow particles around iceberg */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={80}
            array={new Float32Array(Array.from({ length: 240 }, () => (Math.random() - 0.5) * 12))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.08} color="#E6F3FF" transparent opacity={0.7} sizeAttenuation />
      </points>

      {/* Ice sparkles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={30}
            array={new Float32Array(Array.from({ length: 90 }, () => (Math.random() - 0.5) * 8))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.12} color="#B0E0E6" transparent opacity={0.8} sizeAttenuation />
      </points>

    </group>
  )
}
