import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../hooks/useInView';

type ShapeKind = 'icosa' | 'torus' | 'knot' | 'box' | 'octa' | 'sphere';

interface ShapeSpec {
  kind: ShapeKind;
  position: [number, number, number];
  scale: number;
  color: string;
  depth: number;
  wire?: boolean;
}

/** Brand-coloured shapes framing the headline. Depth drives how strongly each reacts to pointer and scroll. */
const SHAPES: ShapeSpec[] = [
  { kind: 'icosa', position: [-4.9, 2.0, -1], scale: 0.55, color: '#2557FF', depth: 1.2 },
  { kind: 'torus', position: [4.9, 2.1, -1.5], scale: 0.5, color: '#9CEE2E', depth: 1 },
  { kind: 'knot', position: [-4.6, -1.9, 0], scale: 0.38, color: '#FF3B9A', depth: 1.5 },
  { kind: 'box', position: [4.5, -1.7, 0.3], scale: 0.52, color: '#111111', depth: 1.6 },
  { kind: 'octa', position: [-6.4, 0.1, -3], scale: 0.42, color: '#7C5CFF', depth: 0.6, wire: true },
  { kind: 'sphere', position: [6.2, 0.2, -2.6], scale: 0.26, color: '#FF6B35', depth: 0.7 },
  { kind: 'icosa', position: [6.6, 3.4, -3.2], scale: 0.38, color: '#2557FF', depth: 0.8, wire: true },
  { kind: 'torus', position: [-6.6, 3.6, -3.4], scale: 0.32, color: '#FF6B35', depth: 0.6, wire: true },
];

function ShapeGeometry({ kind }: { kind: ShapeKind }) {
  switch (kind) {
    case 'icosa':
      return <icosahedronGeometry args={[1, 0]} />;
    case 'torus':
      return <torusGeometry args={[0.8, 0.32, 32, 72]} />;
    case 'knot':
      return <torusKnotGeometry args={[0.8, 0.26, 160, 24]} />;
    case 'octa':
      return <octahedronGeometry args={[1, 0]} />;
    case 'sphere':
      return <sphereGeometry args={[1, 48, 48]} />;
    default:
      return null;
  }
}

function FloatingShape({ spec, index, reducedMotion }: { spec: ShapeSpec; index: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const spin = useMemo(() => 0.15 + (index % 4) * 0.08, [index]);

  useFrame((state, delta) => {
    if (!ref.current || reducedMotion) return;
    const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    const scroll = Math.min(scrollY / window.innerHeight, 1.5);
    ref.current.rotation.x += delta * spin;
    ref.current.rotation.y += delta * spin * 1.3 + scroll * delta * 0.8;

    const tx = spec.position[0] + state.pointer.x * 0.45 * spec.depth;
    const ty = spec.position[1] + state.pointer.y * 0.3 * spec.depth + scroll * 1.6 * spec.depth;
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, tx, 3, delta);
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, ty, 3, delta);
  });

  const material = spec.wire ? (
    <meshBasicMaterial color={spec.color} wireframe transparent opacity={0.45} />
  ) : (
    <meshPhysicalMaterial
      color={spec.color}
      metalness={spec.color === '#111111' ? 0.45 : 0.25}
      roughness={0.22}
      clearcoat={1}
      clearcoatRoughness={0.1}
      envMapIntensity={1.3}
    />
  );

  return (
    <group ref={ref} position={spec.position} scale={spec.scale}>
      <Float speed={reducedMotion ? 0 : 1.4 + index * 0.1} floatIntensity={reducedMotion ? 0 : 0.8} rotationIntensity={0.3}>
        {spec.kind === 'box' ? (
          <RoundedBox args={[1.3, 1.3, 1.3]} radius={0.22} smoothness={5}>
            {material}
          </RoundedBox>
        ) : (
          <mesh>
            <ShapeGeometry kind={spec.kind} />
            {material}
          </mesh>
        )}
      </Float>
    </group>
  );
}

export default function Hero3DScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, '0px');

  return (
    <div ref={wrapperRef} className="h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 6, 6]} intensity={1.6} />
        <Environment resolution={64}>
          <Lightformer form="rect" intensity={2.5} position={[0, 5, 3]} scale={[10, 3, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1.5} position={[-6, 0, 2]} scale={[3, 6, 1]} color="#2557FF" target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.2} position={[6, -1, 2]} scale={[3, 6, 1]} color="#9CEE2E" target={[0, 0, 0]} />
        </Environment>
        {SHAPES.map((spec, i) => (
          <FloatingShape key={i} spec={spec} index={i} reducedMotion={reducedMotion} />
        ))}
      </Canvas>
    </div>
  );
}
