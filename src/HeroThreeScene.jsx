import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'motion/react';

function HeroGeometry({ shouldReduceMotion }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (shouldReduceMotion || !groupRef.current) return;

    groupRef.current.rotation.y += delta * 0.13;
    groupRef.current.rotation.x += delta * 0.045;
  });

  return (
    <group ref={groupRef} rotation={[0.18, 0.2, -0.12]}>
      <mesh>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshBasicMaterial color="#ed9699" wireframe transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[0.9, 0.3, 0.2]}>
        <torusGeometry args={[1.02, 0.008, 8, 96]} />
        <meshBasicMaterial color="#8ed8cc" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[0.2, 1.1, 0.8]}>
        <torusGeometry args={[1.2, 0.006, 8, 96]} />
        <meshBasicMaterial color="#ed9699" transparent opacity={0.5} />
      </mesh>
      <mesh position={[0.82, 0.5, 0.15]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color="#8ed8cc" />
      </mesh>
      <mesh position={[-0.86, -0.38, 0.2]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshBasicMaterial color="#ed9699" />
      </mesh>
    </group>
  );
}

export default function HeroThreeScene() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="hero__three" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 42 }}
        dpr={[1, 1.4]}
        frameloop={shouldReduceMotion ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={<span className="hero__three-fallback" />}
      >
        <HeroGeometry shouldReduceMotion={shouldReduceMotion} />
      </Canvas>
    </div>
  );
}
