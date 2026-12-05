'use client';

// Interactive 3D exhibition-stand scene for the hero.
// Built from primitives with real-world materials (walnut, solid surface, fabric,
// back-lit graphic) and a studio light environment, so it loads instantly with no
// external models or HDR downloads.

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const GOLD = '#c9a96e';
const GOLD_LIGHT = '#e6cf9f';
const WALNUT = '#5a3d27';
const WALL = '#232326';
const SOLID_SURFACE = '#e8e3da';
const CARPET = '#2b2724';

// Back-lit fabric graphic for the lightbox: drawn once on a canvas.
function useLightboxTexture() {
  return useMemo(() => {
    if (typeof document === 'undefined') return null;
    const w = 1024;
    const h = 568;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#f6efe2');
    bg.addColorStop(1, '#e9dcc3');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Soft architectural arcs
    ctx.strokeStyle = 'rgba(160,125,70,0.22)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 1.1, 180 + i * 70, Math.PI, Math.PI * 1.6);
      ctx.stroke();
    }

    ctx.fillStyle = '#1c1a17';
    ctx.font = '500 150px Georgia, "Times New Roman", serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('MUAZZAM', 86, h * 0.44);

    ctx.fillStyle = '#9a7a45';
    ctx.fillRect(90, h * 0.62, 120, 4);

    ctx.fillStyle = '#3a342b';
    ctx.font = '600 30px Arial, Helvetica, sans-serif';
    ctx.fillText('E X P E R I E N T I A L   D E S I G N', 90, h * 0.72);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);
}

function Box({ position, args, color, roughness = 0.8, metalness = 0, rotation, ...rest }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow {...rest}>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

function Booth({ pointer, offsetX }) {
  const group = useRef();
  const lightbox = useLightboxTexture();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g) return;
    const targetY = -0.62 + Math.sin(t * 0.1) * 0.14 + pointer.current.x * 0.28;
    const targetX = pointer.current.y * 0.04;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 2, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, offsetX, 3, delta);
  });

  const slats = Array.from({ length: 11 }, (_, i) => -1.85 + i * 0.3);

  return (
    <group ref={group} position={[offsetX, -1.25, 0]}>
      {/* Raised platform with carpet and aluminium edge trim */}
      <Box position={[0, 0.06, 0]} args={[5.4, 0.12, 4.2]} color="#1a1a1c" roughness={0.6} />
      <Box position={[0, 0.125, 0]} args={[5.36, 0.01, 4.16]} color={CARPET} roughness={1} />
      <mesh position={[0, 0.062, 2.101]}>
        <planeGeometry args={[5.4, 0.12]} />
        <meshStandardMaterial color="#b9b4aa" metalness={0.9} roughness={0.35} />
      </mesh>
      {/* LED skirting strip */}
      <mesh position={[0, 0.02, 2.11]}>
        <boxGeometry args={[5.3, 0.012, 0.01]} />
        <meshStandardMaterial color={GOLD_LIGHT} emissive={GOLD} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>

      {/* Back wall */}
      <Box position={[0, 1.56, -2.03]} args={[5.4, 2.8, 0.16]} color={WALL} roughness={0.92} />
      {/* Lightbox: aluminium frame sits behind, graphic face in front (no z-fighting) */}
      <Box position={[0.55, 1.7, -1.925]} args={[2.98, 1.7, 0.06]} color="#2e2c29" metalness={0.8} roughness={0.35} />
      <mesh position={[0.55, 1.7, -1.892]}>
        <planeGeometry args={[2.84, 1.56]} />
        <meshStandardMaterial
          map={lightbox}
          emissiveMap={lightbox}
          emissive="#ffffff"
          emissiveIntensity={0.85}
          roughness={0.9}
          toneMapped={false}
        />
      </mesh>
      <pointLight position={[0.55, 1.7, -1.2]} intensity={2.5} distance={4} color="#fff1d6" />

      {/* Side wall clad in walnut slats */}
      <Box position={[-2.63, 1.56, -0.45]} args={[0.14, 2.8, 3.3]} color={WALL} roughness={0.92} />
      {slats.map((z) => (
        <Box key={z} position={[-2.52, 1.5, z + 0.05]} args={[0.06, 2.64, 0.12]} color={WALNUT} roughness={0.7} />
      ))}

      {/* Corner LED column */}
      <mesh position={[2.66, 1.56, -1.94]}>
        <boxGeometry args={[0.04, 2.76, 0.04]} />
        <meshStandardMaterial color={GOLD_LIGHT} emissive={GOLD} emissiveIntensity={2} toneMapped={false} />
      </mesh>

      {/* Hanging fabric header ring with cables */}
      <group position={[0.2, 3.55, 0.1]}>
        <mesh>
          <cylinderGeometry args={[1.5, 1.5, 0.42, 96, 1, true]} />
          <meshStandardMaterial color="#d9cfbd" emissive="#f3e3c2" emissiveIntensity={0.12} roughness={1} side={THREE.DoubleSide} />
        </mesh>
        {[0.21, -0.21].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.5, 0.012, 8, 96]} />
            <meshStandardMaterial color="#9b9a96" metalness={0.9} roughness={0.3} />
          </mesh>
        ))}
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.5, 0.7, Math.sin(a) * 1.5]}>
              <cylinderGeometry args={[0.004, 0.004, 1]} />
              <meshBasicMaterial color="#4a4a4a" />
            </mesh>
          );
        })}
      </group>

      {/* Reception counter: solid-surface body, walnut top, LED reveal */}
      <Box position={[1.25, 0.62, 1.0]} args={[1.6, 0.96, 0.62]} color={SOLID_SURFACE} roughness={0.4} />
      <Box position={[1.25, 1.12, 1.0]} args={[1.7, 0.05, 0.7]} color={WALNUT} roughness={0.55} />
      <mesh position={[1.25, 0.2, 1.315]}>
        <planeGeometry args={[1.5, 0.02]} />
        <meshStandardMaterial color={GOLD_LIGHT} emissive={GOLD} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      {/* Counter logo plate */}
      <Box position={[1.25, 0.72, 1.315]} args={[0.42, 0.1, 0.01]} color={GOLD} metalness={0.9} roughness={0.3} />

      {/* Display plinths with products */}
      <Box position={[-1.45, 0.6, 0.55]} args={[0.5, 0.95, 0.5]} color={SOLID_SURFACE} roughness={0.4} />
      <mesh position={[-1.45, 1.22, 0.55]} castShadow>
        <sphereGeometry args={[0.16, 48, 48]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.22} />
      </mesh>
      <Box position={[-0.5, 0.44, 1.35]} args={[0.42, 0.62, 0.42]} color={SOLID_SURFACE} roughness={0.4} />
      <Box position={[-0.5, 0.86, 1.35]} args={[0.18, 0.22, 0.12]} color="#2b2b2e" roughness={0.3} metalness={0.3} />

      {/* Bar stool */}
      <group position={[0.75, 0.13, 1.75]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.7]} />
          <meshStandardMaterial color="#b9b4aa" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.72, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.17, 0.05, 32]} />
          <meshStandardMaterial color="#1f1d1b" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.015, 32]} />
          <meshStandardMaterial color="#b9b4aa" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Planter */}
      <group position={[2.25, 0.13, -1.35]}>
        <Box position={[0, 0.25, 0]} args={[0.36, 0.5, 0.36]} color="#1e1e20" roughness={0.6} />
        {[[-0.05, 0.75, 0], [0.08, 0.68, 0.06], [0, 0.85, -0.06]].map((p, i) => (
          <mesh key={i} position={p} castShadow>
            <sphereGeometry args={[0.2 - i * 0.03, 16, 16]} />
            <meshStandardMaterial color="#3d4a33" roughness={0.9} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(true);
  const [offsetX, setOffsetX] = useState(2.1);

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onResize = () => setOffsetX(window.innerWidth < 900 ? 0 : 2.1);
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
        shadows="soft"
        dpr={[1, 1.75]}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [10.5, 4.6, 13], fov: 30, near: 0.1, far: 80 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl, camera }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.0;
          camera.lookAt(0, 0.4, 0);
        }}
      >
        <color attach="background" args={['#0a0a0b']} />
        <fog attach="fog" args={['#0a0a0b', 16, 34]} />

        {/* Studio reflections without downloading an HDR */}
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2} position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} color="#fff4e2" />
          <Lightformer intensity={1} position={[-6, 2, 3]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#ffffff" />
          <Lightformer intensity={0.8} position={[6, 2, -2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color={GOLD_LIGHT} />
        </Environment>

        <ambientLight intensity={0.12} />
        <directionalLight
          position={[6, 9, 6]}
          intensity={1.1}
          color="#fff3e0"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0004}
          shadow-normalBias={0.02}
          shadow-camera-left={-7}
          shadow-camera-right={7}
          shadow-camera-top={7}
          shadow-camera-bottom={-7}
        />
        {/* Track spotlights washing the back wall */}
        <spotLight position={[-1, 5, 2.5]} angle={0.45} penumbra={1} intensity={30} color="#ffe9c7" castShadow={false} />
        <spotLight position={[3.5, 5, 3]} angle={0.4} penumbra={1} intensity={22} color="#ffe9c7" castShadow={false} />

        <Booth pointer={pointer} offsetX={offsetX} />

        <gridHelper args={[60, 60, '#242220', '#151417']} position={[0, -1.26, 0]} />
        <ContactShadows position={[offsetX, -1.25, 0]} opacity={0.7} scale={16} blur={2.4} far={5} resolution={512} color="#000000" />
      </Canvas>
    </div>
  );
}
