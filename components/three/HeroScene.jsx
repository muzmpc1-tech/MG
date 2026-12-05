'use client';

// Interactive 3D exhibition-architecture scene for the hero.
// Built entirely from primitives (no external models / HDRs) so it loads instantly.

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Edges, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const GOLD = '#c9a96e';
const GOLD_LIGHT = '#e6cf9f';
const CHARCOAL = '#18181b';

function Panel({ position, args, color = CHARCOAL, edge = true, roughness = 0.75, metalness = 0.15 }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      {edge && <Edges color={GOLD} threshold={20} />}
    </mesh>
  );
}

function Booth({ pointer, offsetX }) {
  const group = useRef();
  const ring = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g) return;
    const targetY = -0.62 + Math.sin(t * 0.12) * 0.22 + pointer.current.x * 0.38;
    const targetX = pointer.current.y * 0.07;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2.2, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 2.2, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, offsetX, 3, delta);
    if (ring.current) ring.current.rotation.z = t * 0.25;
  });

  const slats = Array.from({ length: 9 }, (_, i) => -1.65 + i * 0.32);

  return (
    <group ref={group} position={[offsetX, -1.25, 0]}>
      {/* Raised platform */}
      <Panel position={[0, 0.08, 0]} args={[5.4, 0.16, 4.2]} color="#141417" roughness={0.45} metalness={0.3} />
      <mesh position={[0, 0.163, 2.06]}>
        <boxGeometry args={[5.4, 0.012, 0.04]} />
        <meshStandardMaterial color={GOLD_LIGHT} emissive={GOLD} emissiveIntensity={2.2} toneMapped={false} />
      </mesh>

      {/* Back brand wall */}
      <Panel position={[0, 1.56, -2.04]} args={[5.4, 2.8, 0.14]} />
      {/* Lightbox */}
      <mesh position={[0.55, 1.7, -1.955]}>
        <planeGeometry args={[2.8, 1.55]} />
        <meshStandardMaterial color="#f6ead2" emissive="#f1dfba" emissiveIntensity={1.15} toneMapped={false} />
      </mesh>
      <mesh position={[0.55, 1.7, -1.965]}>
        <boxGeometry args={[2.95, 1.7, 0.02]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.3} />
      </mesh>
      {/* Brand line on lightbox */}
      <mesh position={[0.55, 1.7, -1.945]}>
        <planeGeometry args={[1.2, 0.05]} />
        <meshBasicMaterial color="#1a1814" />
      </mesh>

      {/* Side wall with vertical slats */}
      <Panel position={[-2.63, 1.56, -0.45]} args={[0.14, 2.8, 3.3]} />
      {slats.map((z) => (
        <mesh key={z} position={[-2.5, 1.5, z + 0.05]} castShadow>
          <boxGeometry args={[0.07, 2.6, 0.07]} />
          <meshStandardMaterial color="#2a2722" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}

      {/* LED column */}
      <mesh position={[2.64, 1.56, -1.96]}>
        <boxGeometry args={[0.05, 2.8, 0.05]} />
        <meshStandardMaterial color={GOLD_LIGHT} emissive={GOLD} emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* Hanging header ring */}
      <group position={[0.2, 3.55, 0.1]}>
        <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.035, 16, 120]} />
          <meshStandardMaterial color={GOLD_LIGHT} emissive={GOLD} emissiveIntensity={1.6} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.012, 8, 120]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 1.1, 0.7, 0]}>
            <cylinderGeometry args={[0.005, 0.005, 1.4]} />
            <meshBasicMaterial color="#5c5444" />
          </mesh>
        ))}
      </group>

      {/* Reception counter */}
      <Panel position={[1.25, 0.66, 1.0]} args={[1.6, 1.0, 0.62]} color="#1f1f23" />
      <mesh position={[1.25, 1.18, 1.0]} castShadow>
        <boxGeometry args={[1.68, 0.045, 0.7]} />
        <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[1.25, 0.66, 1.315]}>
        <planeGeometry args={[1.4, 0.03]} />
        <meshStandardMaterial color={GOLD_LIGHT} emissive={GOLD} emissiveIntensity={2.5} toneMapped={false} />
      </mesh>

      {/* Display plinths */}
      <Panel position={[-1.45, 0.62, 0.55]} args={[0.55, 0.95, 0.55]} color="#202024" />
      <Float speed={2} rotationIntensity={1.2} floatIntensity={0.6}>
        <mesh position={[-1.45, 1.45, 0.55]} castShadow>
          <icosahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} flatShading />
        </mesh>
      </Float>
      <Panel position={[-0.5, 0.46, 1.35]} args={[0.45, 0.62, 0.45]} color="#202024" />
      <Float speed={1.6} rotationIntensity={1.5} floatIntensity={0.5}>
        <mesh position={[-0.5, 1.05, 1.35]} castShadow>
          <boxGeometry args={[0.28, 0.28, 0.28]} />
          <meshStandardMaterial color="#e9e3d8" roughness={0.35} metalness={0.1} />
        </mesh>
      </Float>
    </group>
  );
}

function FloatingFrame({ position, size, speed = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh position={position} rotation={[0.3, 0.6, 0.1]}>
        <boxGeometry args={size} />
        <meshBasicMaterial transparent opacity={0.015} color={GOLD} depthWrite={false} />
        <Edges color={GOLD} />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  const wrap = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(true);
  const [offsetX, setOffsetX] = useState(3.4);

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onResize = () => setOffsetX(window.innerWidth < 900 ? 0 : 2.8);
    onResize();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    // Pause rendering when the hero is off-screen.
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="hero-scene">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [10.5, 4.6, 13], fov: 30, near: 0.1, far: 80 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl, camera }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          camera.lookAt(0, 0.4, 0);
        }}
      >
        <color attach="background" args={['#0a0a0b']} />
        <fog attach="fog" args={['#0a0a0b', 15, 32]} />

        <ambientLight intensity={0.35} />
        <hemisphereLight args={['#f3e7d0', '#0a0a0b', 0.35]} />
        <directionalLight
          position={[6, 9, 5]}
          intensity={1.4}
          color="#fff3e0"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
        />
        <spotLight position={[-4, 7, 4]} angle={0.5} penumbra={0.9} intensity={60} color={GOLD_LIGHT} />
        <pointLight position={[1.5, 1.2, 2.5]} intensity={6} color={GOLD} distance={7} />

        <Booth pointer={pointer} offsetX={offsetX} />

        <FloatingFrame position={[-4.6, 2.2, -3]} size={[1.4, 1.4, 1.4]} speed={1.2} />
        <FloatingFrame position={[5.2, 2.6, -2.5]} size={[0.9, 1.8, 0.9]} speed={0.9} />
        <FloatingFrame position={[4.2, -0.2, 3]} size={[0.6, 0.6, 0.6]} speed={1.5} />

        <gridHelper args={[60, 60, '#2b2822', '#17161a']} position={[0, -1.26, 0]} />
        <ContactShadows position={[offsetX, -1.25, 0]} opacity={0.65} scale={16} blur={2.6} far={5} resolution={512} color="#000000" />
      </Canvas>
    </div>
  );
}
