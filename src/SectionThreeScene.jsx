import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'motion/react';

const palettes = {
  profile: ['#b82e3b', '#8ed8cc'],
  services: ['#8ed8cc', '#ed9699'],
  skills: ['#ed9699', '#8ed8cc'],
  projects: ['#b82e3b', '#d9775d'],
  contact: ['#ed9699', '#8ed8cc'],
};

function SectionGeometry({ variant, shouldReduceMotion }) {
  const groupRef = useRef(null);
  const [primary, secondary] = palettes[variant];

  useFrame((_, delta) => {
    if (shouldReduceMotion || !groupRef.current) return;

    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.rotation.x += delta * 0.035;
  });

  return (
    <group ref={groupRef} rotation={[0.16, 0.24, -0.1]}>
      {variant === 'profile' && (
        <>
          <mesh>
            <sphereGeometry args={[0.72, 18, 14]} />
            <meshBasicMaterial color={primary} wireframe transparent opacity={0.68} />
          </mesh>
          <mesh rotation={[0.8, 0.2, 0.3]}>
            <torusGeometry args={[0.96, 0.009, 8, 80]} />
            <meshBasicMaterial color={secondary} transparent opacity={0.84} />
          </mesh>
          <mesh position={[0.8, 0.4, 0.2]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color={secondary} />
          </mesh>
        </>
      )}
      {variant === 'services' && (
        <>
          <mesh rotation={[0.3, 0.4, 0]}>
            <torusKnotGeometry args={[0.64, 0.08, 88, 10, 2, 3]} />
            <meshBasicMaterial color={primary} wireframe transparent opacity={0.72} />
          </mesh>
          <mesh rotation={[0.9, 0.1, 0.4]}>
            <torusGeometry args={[1.02, 0.008, 8, 80]} />
            <meshBasicMaterial color={secondary} transparent opacity={0.82} />
          </mesh>
        </>
      )}
      {variant === 'skills' && (
        <>
          <mesh>
            <octahedronGeometry args={[0.72, 1]} />
            <meshBasicMaterial color={primary} wireframe transparent opacity={0.7} />
          </mesh>
          <mesh rotation={[0.6, 0.2, 0.3]}>
            <torusGeometry args={[1, 0.008, 8, 80]} />
            <meshBasicMaterial color={secondary} transparent opacity={0.84} />
          </mesh>
          <mesh position={[-0.82, -0.28, 0.2]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color={secondary} />
          </mesh>
        </>
      )}
      {variant === 'projects' && (
        <>
          <mesh position={[-0.48, -0.1, 0]} rotation={[0.35, 0.45, 0.2]}>
            <boxGeometry args={[0.72, 0.72, 0.72]} />
            <meshBasicMaterial color={primary} wireframe transparent opacity={0.74} />
          </mesh>
          <mesh position={[0.48, 0.35, 0.15]} rotation={[0.2, 0.3, 0.5]}>
            <boxGeometry args={[0.42, 0.42, 0.42]} />
            <meshBasicMaterial color={secondary} wireframe transparent opacity={0.84} />
          </mesh>
          <mesh position={[0.55, -0.48, -0.1]} rotation={[0.4, 0.2, 0.2]}>
            <boxGeometry args={[0.24, 0.24, 0.24]} />
            <meshBasicMaterial color={primary} wireframe transparent opacity={0.66} />
          </mesh>
        </>
      )}
      {variant === 'contact' && (
        <>
          <mesh rotation={[0.2, 0.3, 0]}>
            <dodecahedronGeometry args={[0.66, 0]} />
            <meshBasicMaterial color={primary} wireframe transparent opacity={0.72} />
          </mesh>
          <mesh rotation={[0.8, 0.2, 0.4]}>
            <torusGeometry args={[1, 0.009, 8, 80]} />
            <meshBasicMaterial color={secondary} transparent opacity={0.84} />
          </mesh>
          <mesh position={[0.72, 0.58, 0.12]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color={secondary} />
          </mesh>
        </>
      )}
    </group>
  );
}

export default function SectionThreeScene({ variant }) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`section-three section-three--${variant}`} aria-hidden="true">
      <span className="section-three__fallback" />
      {isVisible && (
        <Canvas
          camera={{ position: [0, 0, 3.2], fov: 44 }}
          dpr={1}
          frameloop={shouldReduceMotion ? 'demand' : 'always'}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
          fallback={<span className="section-three__fallback" />}
        >
          <SectionGeometry variant={variant} shouldReduceMotion={shouldReduceMotion} />
        </Canvas>
      )}
    </div>
  );
}
