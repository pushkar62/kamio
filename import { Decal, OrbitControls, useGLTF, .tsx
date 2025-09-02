import { Decal, OrbitControls, useGLTF, useTexture } from "@react-three/drei"

function Torso({ color, logoUrl }: { color: string; logoUrl?: string | null }) {
  const texture = logoUrl ? useTexture(logoUrl) : null
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {texture && (
        <Decal
          position={[0, 0.04, 0.15]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1, 1, 1]}
          map={texture}
        />
      )}
    </group>
  )
}

export default function TShirtCanvas({ logoUrl }: { logoUrl?: string | null }) {
  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Suspense fallback={null}>
        <OrbitControls />
        <Torso color="white" logoUrl={logoUrl} />
      </Suspense>
    </Canvas>
  )
}