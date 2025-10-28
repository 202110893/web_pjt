"use client"

import { useFrame, useThree } from "@react-three/fiber"
import { useRef } from "react"

interface ScrollCameraProps {
  scrollProgress: number
}

export default function ScrollCamera({ scrollProgress }: ScrollCameraProps) {
  const { camera } = useThree()
  const targetY = useRef(2)
  const targetZ = useRef(6)

  useFrame(() => {
    // Start: above water (y: 2, z: 6)
    // End: underwater (y: -3, z: 4)
    targetY.current = 2 - scrollProgress * 5
    targetZ.current = 6 - scrollProgress * 2

    // Smooth camera movement
    camera.position.y += (targetY.current - camera.position.y) * 0.05
    camera.position.z += (targetZ.current - camera.position.z) * 0.05

    // Look at the iceberg center, adjusting focus as we go deeper
    camera.lookAt(0, -scrollProgress * 2, 0)
  })

  return null
}
