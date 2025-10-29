"use client"

import { useFrame, useThree } from "@react-three/fiber"
import { useRef } from "react"

interface ScrollCameraProps {
  scrollProgress: number
}

export default function ScrollCamera({ scrollProgress }: ScrollCameraProps) {
  const { camera } = useThree()
  const targetY = useRef<number>(2)
  const targetZ = useRef<number>(6)

  useFrame(() => {
    if (!camera) return
    
    // scrollProgress가 undefined일 때를 대비한 안전장치
    const safeScrollProgress = scrollProgress || 0
    
    // Start: above water (y: 2, z: 6)
    // End: underwater (y: -3, z: 4)
    targetY.current = 2 - safeScrollProgress * 5
    targetZ.current = 6 - safeScrollProgress * 2

    // Smooth camera movement
    camera.position.y += (targetY.current - camera.position.y) * 0.05
    camera.position.z += (targetZ.current - camera.position.z) * 0.05

    // Look at the iceberg center, adjusting focus as we go deeper
    camera.lookAt(0, -safeScrollProgress * 2, 0)
  })

  return null
}
