"use client"

import { Canvas } from "@react-three/fiber"
import { PerspectiveCamera, Environment } from "@react-three/drei"
import { Suspense, useEffect, useState } from "react"
import Iceberg from "./iceberg"
import DeepWebOverlay from "./deep-web-overlay"
import ScrollCamera from "./scroll-camera"

export default function DeepWebScene() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = window.scrollY / scrollHeight
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed inset-0 w-full h-screen bg-background">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 2, 6]} />
        <ScrollCamera scrollProgress={scrollProgress} />

        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={0.3} />
        <pointLight position={[0, 3, 0]} intensity={1} color="#00d4ff" />
        <pointLight position={[0, -3, 0]} intensity={0.5} color="#0088ff" />

        <Suspense fallback={null}>
          <Iceberg />
          <Environment preset="night" />
        </Suspense>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial
            color="#001133"
            transparent
            opacity={0.7 - scrollProgress * 0.3}
            metalness={0.6}
            roughness={0.3}
            emissive="#002244"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Canvas>

      <DeepWebOverlay scrollProgress={scrollProgress} />
    </div>
  )
}
