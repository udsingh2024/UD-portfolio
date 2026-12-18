import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../hooks/useInView';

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

const ORBITERS = [
  { radius: 1.72, speed: 0.9, size: 0.09, color: '#1F4BFF', tilt: [Math.PI / 2.4, 0.25, 0] },
  { radius: 1.72, speed: 0.9, size: 0.06, color: '#C8F169', tilt: [Math.PI / 2.4, 0.25, 0], phase: Math.PI },
  { radius: 1.45, speed: -1.3, size: 0.07, color: '#FF3B9A', tilt: [Math.PI / 1.7, -0.6, 0.4] },
] as const;

function Orbiter({
  radius,
  speed,
  size,
  color,
  tilt,
  phase = 0,
  paused,
}: {
  radius: number;
  speed: number;
  size: number;
  color: string;
  tilt: readonly [number, number, number];
  phase?: number;
  paused: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current || paused) return;
    const t = state.clock.getElapsedTime() * speed + phase;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
  });
  return (
    <group rotation={tilt as unknown as THREE.Euler}>
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[radius, 0.012, 12, 96]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ref} position={[Math.cos(phase) * radius, Math.sin(phase) * radius, 0]}>
        <sphereGeometry args={[size, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
    </group>
  );
}

function StudioSculptureU({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const spinBoost = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(buildLetterUShape(), {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.08,
      bevelSegments: 8,
      curveSegments: 48,
    });
    geo.center();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const scaleTarget = hovered ? 1.08 : 1;
    groupRef.current.scale.lerp(new THREE.Vector3(scaleTarget, scaleTarget, scaleTarget), Math.min(1, delta * 6));
    if (reducedMotion) return;

    const t = state.clock.getElapsedTime();
    spinBoost.current = THREE.MathUtils.damp(spinBoost.current, 0, 2.2, delta);
    if (meshRef.current) meshRef.current.rotation.y += spinBoost.current * delta;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.6 + Math.sin(t * 0.6) * 0.22,
      Math.min(1, delta * 3.5)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.35 + Math.cos(t * 0.4) * 0.08,
      Math.min(1, delta * 3.5)
    );
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.14}
        floatIntensity={reducedMotion ? 0 : 0.32}
      >
        <mesh
          ref={meshRef}
          geometry={geometry}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = '';
          }}
          onClick={() => {
            spinBoost.current = Math.PI * 4;
          }}
        >
          <meshPhysicalMaterial
            color="#111111"
            metalness={0.9}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={hovered ? 1 : 0.55}
            iridescenceIOR={1.6}
            iridescenceThicknessRange={[180, 620]}
            envMapIntensity={1.6}
          />
        </mesh>

        {ORBITERS.map((o, i) => (
          <Orbiter key={i} {...o} paused={reducedMotion} />
        ))}
      </Float>
    </group>
  );
}

export default function InteractiveU3DCanvas({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef);

  return (
    <div ref={wrapperRef} className="h-full w-full">
      <Canvas
        dpr={[1, 1.6]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0.1, 5.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
        <pointLight position={[-3, 2, 3]} intensity={1.6} color="#1F4BFF" />
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={3} position={[0, 5, 2]} scale={[10, 4, 1]} color="#ffffff" />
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
          <Lightformer form="ring" intensity={2} position={[0, -4, 3]} scale={3} color="#FF3B9A" />
        </Environment>
        <StudioSculptureU reducedMotion={reducedMotion} />
        {!reducedMotion && <Sparkles count={28} scale={[4, 3, 2]} size={2.2} speed={0.35} color="#1F4BFF" opacity={0.7} />}
        <ContactShadows position={[0, -1.55, 0]} opacity={0.28} scale={6} blur={2.6} far={3} />
      </Canvas>
    </div>
  );
}
