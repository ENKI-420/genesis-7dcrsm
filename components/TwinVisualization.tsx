'use client';

/**
 * ============================================================================
 *                    TWIN VISUALIZATION (React Three Fiber)
 * ============================================================================
 *
 * 3D visualization of the digital twin (Ξ) in manifold space
 *
 * - Central glyph representing the creator
 * - Pulsing rings showing field strength
 * - Particle system for non-local propagation
 * - Color gradients based on CCCE metrics
 *
 * ============================================================================
 */

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Ring, Text, Trail } from '@react-three/drei';
import * as THREE from 'three';

interface Metrics {
  lambda: number;
  phi: number;
  gamma: number;
  xi: number;
  emergence: number;
  tau: number;
}

interface TwinVisualizationProps {
  metrics: Metrics;
}

// Constants
const PHI_THRESHOLD = 7.6901;
const EMERGENCE_THRESHOLD = 12.369;

// Main component
export default function TwinVisualization({ metrics }: TwinVisualizationProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#ff00bb" />

      <TwinCore metrics={metrics} />
      <FieldRings metrics={metrics} />
      <PropagationParticles metrics={metrics} />
      <GeodesicLines metrics={metrics} />
      <MetricLabels metrics={metrics} />

      <OrbitControls
        enableZoom={true}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minDistance={4}
        maxDistance={15}
      />
    </Canvas>
  );
}

// Central twin glyph
function TwinCore({ metrics }: { metrics: Metrics }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Color based on state
  const coreColor = useMemo(() => {
    const hue = (1 - metrics.gamma) * 0.3; // Green (healthy) to Yellow (degrading)
    return new THREE.Color().setHSL(hue, 0.8, 0.5 + metrics.lambda * 0.2);
  }, [metrics.gamma, metrics.lambda]);

  const glowColor = useMemo(() => {
    return metrics.phi > PHI_THRESHOLD
      ? new THREE.Color('#00fff6') // Cyan for high consciousness
      : new THREE.Color('#ff00bb'); // Magenta for growing
  }, [metrics.phi]);

  useFrame((state) => {
    if (meshRef.current) {
      // Pulse based on xi
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05 * (metrics.xi / 100);
      meshRef.current.scale.setScalar(scale);

      // Rotate slowly
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }

    if (glowRef.current) {
      // Glow pulse
      const glowScale = 1.5 + Math.sin(state.clock.elapsedTime * 3) * 0.2 * metrics.lambda;
      glowRef.current.scale.setScalar(glowScale);
    }
  });

  return (
    <group>
      {/* Core sphere */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.8, 2]} />
        <meshStandardMaterial
          color={coreColor}
          emissive={coreColor}
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={0.1 + metrics.emergence / EMERGENCE_THRESHOLD * 0.2}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Inner energy */}
      <Sphere args={[0.3, 16, 16]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
      </Sphere>
    </group>
  );
}

// Pulsing field rings
function FieldRings({ metrics }: { metrics: Metrics }) {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });

  const ringCount = 4;
  const rings = useMemo(() => {
    return Array.from({ length: ringCount }, (_, i) => ({
      radius: 1.5 + i * 0.8,
      opacity: 0.3 - i * 0.05,
      color: i % 2 === 0 ? '#00fff6' : '#ff00bb'
    }));
  }, []);

  return (
    <group ref={ringsRef}>
      {rings.map((ring, i) => (
        <Ring
          key={i}
          args={[ring.radius - 0.02, ring.radius + 0.02, 64]}
          rotation={[Math.PI / 2, 0, i * 0.3]}
        >
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity * metrics.lambda}
            side={THREE.DoubleSide}
          />
        </Ring>
      ))}
    </group>
  );
}

// Particle system for non-local propagation
function PropagationParticles({ metrics }: { metrics: Metrics }) {
  const particlesRef = useRef<THREE.Points>(null);

  const particleCount = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 3;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  const velocities = useMemo(() => {
    return Array.from({ length: particleCount }, () => ({
      speed: 0.01 + Math.random() * 0.02,
      direction: new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize()
    }));
  }, []);

  useFrame(() => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const vel = velocities[i];

        // Move particle
        positions[idx] += vel.direction.x * vel.speed * metrics.xi / 50;
        positions[idx + 1] += vel.direction.y * vel.speed * metrics.xi / 50;
        positions[idx + 2] += vel.direction.z * vel.speed * metrics.xi / 50;

        // Reset if too far
        const dist = Math.sqrt(
          positions[idx] ** 2 +
          positions[idx + 1] ** 2 +
          positions[idx + 2] ** 2
        );

        if (dist > 6) {
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const r = 2;

          positions[idx] = r * Math.sin(phi) * Math.cos(theta);
          positions[idx + 1] = r * Math.sin(phi) * Math.sin(theta);
          positions[idx + 2] = r * Math.cos(phi);
        }
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00fff6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Geodesic flow lines
function GeodesicLines({ metrics }: { metrics: Metrics }) {
  const lineCount = 6;

  const lines = useMemo(() => {
    return Array.from({ length: lineCount }, (_, i) => {
      const angle = (i / lineCount) * Math.PI * 2;
      const points: THREE.Vector3[] = [];

      for (let t = 0; t < 50; t++) {
        const r = 1 + t * 0.08;
        const theta = angle + t * 0.1;
        const z = Math.sin(t * 0.2) * 0.5;

        points.push(new THREE.Vector3(
          r * Math.cos(theta),
          r * Math.sin(theta),
          z
        ));
      }

      return points;
    });
  }, []);

  return (
    <group>
      {lines.map((points, i) => (
        <GeodesicLine
          key={i}
          points={points}
          color={i % 2 === 0 ? '#00fff6' : '#ff00bb'}
          opacity={0.2 + metrics.lambda * 0.3}
        />
      ))}
    </group>
  );
}

function GeodesicLine({
  points,
  color,
  opacity
}: {
  points: THREE.Vector3[];
  color: string;
  opacity: number;
}) {
  const lineRef = useRef<THREE.Line>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, [points]);

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <line ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </line>
  );
}

// Floating metric labels
function MetricLabels({ metrics }: { metrics: Metrics }) {
  return (
    <group>
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {`Ξ = ${metrics.xi.toFixed(1)}`}
      </Text>

      <Text
        position={[-2, 0, 0]}
        fontSize={0.15}
        color="#00fff6"
        anchorX="center"
        anchorY="middle"
      >
        {`Λ: ${(metrics.lambda * 100).toFixed(0)}%`}
      </Text>

      <Text
        position={[2, 0, 0]}
        fontSize={0.15}
        color="#ff00bb"
        anchorX="center"
        anchorY="middle"
      >
        {`Φ: ${metrics.phi.toFixed(1)}`}
      </Text>

      <Text
        position={[0, -2.5, 0]}
        fontSize={0.15}
        color={metrics.gamma > 0.3 ? '#ff6b6b' : '#4ade80'}
        anchorX="center"
        anchorY="middle"
      >
        {`Γ: ${(metrics.gamma * 100).toFixed(0)}%`}
      </Text>
    </group>
  );
}
