"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, OrbitControls, RoundedBox, Decal, useTexture } from "@react-three/drei"
import * as THREE from 'three'
import * as React from "react"

export type TShirtCanvasHandle = {
  capture: () => string | null
}

function Torso({ color, logoUrl }: { color: string; logoUrl?: string | null }) {
  const texture = logoUrl ? useTexture(logoUrl, (texture) => {
    // Enable mipmaps and set appropriate texture filtering
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipMapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    // Optimize memory usage
    texture.needsUpdate = true;
  }) : null;

  // Memoize materials to prevent unnecessary recreations
  const standardMaterial = React.useMemo(() => (
    <meshStandardMaterial color={color} metalness={0.2} roughness={0.6} />
  ), [color]);

  const decalMaterial = React.useMemo(() => (
    texture && <meshBasicMaterial map={texture} transparent />
  ), [texture]);

  return (
    <group>
      <RoundedBox args={[0.9, 1.1, 0.4]} radius={0.08} smoothness={4} position={[0, 0, 0]}> 
        {standardMaterial}
      </RoundedBox>
      {logoUrl && texture && (
        <group position={[0, 0.15, 0.205]}>
          <Decal position={[0, 0, 0]} rotation={[0, 0, 0]} scale={[0.35, 0.35, 0.35]}>
            {decalMaterial}
          </Decal>
        </group>
      )}
    </group>
  )
}

const Scene = ({ color, logoUrl }: { color: string; logoUrl?: string | null }) => (
  <>
    <ambientLight intensity={0.6} />
    <directionalLight position={[3, 3, 3]} intensity={1.2} />
    <Torso color={color} logoUrl={logoUrl} />
    {/* Left sleeve */}
    <RoundedBox args={[0.45, 0.25, 0.4]} radius={0.06} smoothness={4} position={[-0.68, 0.25, 0]}>
      <meshStandardMaterial color={color} metalness={0.2} roughness={0.6} />
    </RoundedBox>
    {/* Right sleeve */}
    <RoundedBox args={[0.45, 0.25, 0.4]} radius={0.06} smoothness={4} position={[0.68, 0.25, 0]}>
      <meshStandardMaterial color={color} metalness={0.2} roughness={0.6} />
    </RoundedBox>
    {/* Collar */}
    <RoundedBox args={[0.35, 0.08, 0.35]} radius={0.04} smoothness={4} position={[0, 0.6, 0]}>
      <meshStandardMaterial color="#e5e7eb" metalness={0.1} roughness={0.8} />
    </RoundedBox>
    <Environment preset="city" />
    <OrbitControls enablePan={false} minDistance={1.2} maxDistance={3} />
  </>
)

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center text-red-500">
          Failed to load 3D preview
        </div>
      )
    }
    return this.props.children
  }
}

export const TShirtCanvas = React.forwardRef<TShirtCanvasHandle, { color?: string; logoUrl?: string | null }>(
  function TShirtCanvas({ color = "#111111", logoUrl = null }, ref) {
    const canvasRef = React.useRef<HTMLDivElement>(null)
    const [error, setError] = React.useState<string | null>(null)

    React.useImperativeHandle(ref, () => ({
      capture: () => {
        const canvas = canvasRef.current?.querySelector("canvas")
        if (!canvas) return null
        try {
          // Get the device pixel ratio
          const dpr = window.devicePixelRatio || 1
          // Create a temporary canvas for high-quality capture
          const tempCanvas = document.createElement('canvas')
          const ctx = tempCanvas.getContext('2d')
          if (!ctx) return null
          
          // Set the canvas size to match the original * DPR
          tempCanvas.width = canvas.width * dpr
          tempCanvas.height = canvas.height * dpr
          
          // Draw the original canvas scaled up
          ctx.scale(dpr, dpr)
          ctx.drawImage(canvas, 0, 0)
          
          return tempCanvas.toDataURL("image/png")
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to capture image')
          return null
        }
      },
    }))

    return (
      <div ref={canvasRef} className="w-full h-[380px] sm:h-[460px] rounded-lg border bg-white">
        {error ? (
          <div className="w-full h-full flex items-center justify-center text-red-500">
            {error}
          </div>
        ) : (
          <ErrorBoundary>
            <Canvas camera={{ position: [0.8, 0.7, 1.6], fov: 45 }} dpr={[1, 2]}>
              <Scene color={color} logoUrl={logoUrl} />
            </Canvas>
          </ErrorBoundary>
        )}
      </div>
    )
  },
)
