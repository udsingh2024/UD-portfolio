import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function buildLetterUShape(): THREE.Shape {
  const shape = new THREE.Shape();
  const outerR = 1.04;
  const innerR = 0.56;
  const topY = 1.2;
  const arcCenterY = -0.15;

  shape.moveTo(-outerR, topY);
  shape.lineTo(-innerR, topY);
  shape.lineTo(-innerR, arcCenterY);
  shape.absarc(0, arcCenterY, innerR, Math.PI, Math.PI * 2, false);
  shape.lineTo(innerR, topY);
  shape.lineTo(outerR, topY);
  shape.lineTo(outerR, arcCenterY);
  shape.absarc(0, arcCenterY, outerR, 0, -Math.PI, true);
  shape.lineTo(-outerR, topY);

  return shape;
}

function StudioSculptureU({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(buildLetterUShape(), {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.08,
      bevelSegments: 6,
      curveSegments: 36,
    });
    geo.center();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.55 + Math.sin(t * 0.6) * 0.2,
      Math.min(1, delta * 3.5)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.3 + Math.cos(t * 0.4) * 0.08,
      Math.min(1, delta * 3.5)
    );
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.14}
        floatIntensity={reducedMotion ? 0 : 0.32}
      >
        <mesh geometry={geometry}>
          <meshPhysicalMaterial
            color="#111111"
            metalness={0.85}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={1.4}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[1.72, 0.02, 16, 84]} />
          <meshBasicMaterial color="#1F4BFF" />
        </mesh>
      </Float>
    </group>
  );
}

export default function InteractiveU3DCanvas({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.1, 4.9], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={1.6} color="#1F4BFF" />
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 5, 2]}
          scale={[10, 4, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-5, 0, 2]}
          scale={[4, 6, 1]}
          color="#1F4BFF"
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[5, -2, 2]}
          scale={[4, 5, 1]}
          color="#C8F169"
          target={[0, 0, 0]}
        />
      </Environment>
      <StudioSculptureU reducedMotion={reducedMotion} />
    </Canvas>
  );
}

