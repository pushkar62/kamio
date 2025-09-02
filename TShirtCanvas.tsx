import { Canvas } from '@react-three/fiber';
import { Suspense, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

function Torso({ ...props }) {
  // Add error handling for texture loading
  const textureProps = useMemo(
    () => ({
      onError: (e) => {
        console.error('Error loading texture:', e);
      },
    }),
    []
  );

  // Provide a fallback texture or handle loading errors
  const texture = useTexture({
    map: '/path/to/your/texture.png', // Make sure this path is correct
    ...textureProps,
  });

  // Add error boundary
  if (!texture) {
    console.warn('Texture failed to load, using fallback');
    // Use a default color or basic material if texture fails
    return (
      <mesh {...props}>
        <meshBasicMaterial color="#ffffff" />
        {/* ...existing code... */}
      </mesh>
    );
  }

  return (
    <mesh {...props}>
      <meshStandardMaterial {...texture} />
      {/* ...existing code... */}
    </mesh>
  );
}

// Main Scene component
function Scene() {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <Torso />
      {/* ...existing code... */}
    </Suspense>
  );
}

export default function TShirtCanvas() {
  return (
    <Canvas>
      <Scene />
    </Canvas>
  );
}