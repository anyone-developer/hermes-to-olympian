"use client";

import { useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import {
  Float,
  Environment,
  ContactShadows,
  Lightformer,
  MeshDistortMaterial,
  OrbitControls,
} from "@react-three/drei";

/* ─── Unified trophy body — one continuous LatheGeometry ─── */
function TrophyBody() {
  const geometry = useMemo(() => {
    const p: [number, number][] = [
      [0.00, 0.00], [0.60, 0.00], [0.62, 0.02], [0.60, 0.05],
      [0.55, 0.08], [0.40, 0.15], [0.28, 0.22], [0.18, 0.30],
      [0.10, 0.40], [0.08, 0.55], [0.07, 0.70],
      [0.10, 0.78], [0.14, 0.85], [0.15, 0.90], [0.14, 0.95], [0.10, 1.02],
      [0.08, 1.10], [0.07, 1.20],
      [0.08, 1.28], [0.12, 1.35],
      [0.22, 1.45], [0.36, 1.55], [0.50, 1.63], [0.64, 1.70],
      [0.76, 1.76], [0.86, 1.82], [0.94, 1.88], [1.00, 1.94], [1.04, 2.00],
      [1.06, 2.05], [1.07, 2.08], [1.06, 2.10], [1.04, 2.11], [1.00, 2.10],
      [0.94, 2.06], [0.86, 2.00], [0.76, 1.94], [0.64, 1.88],
      [0.50, 1.80], [0.36, 1.72], [0.22, 1.63], [0.12, 1.52],
      [0.05, 1.40], [0.00, 1.36],
    ];
    return new THREE.LatheGeometry(
      p.map(([r, y]) => new THREE.Vector2(r, y)),
      64
    );
  }, []);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <MeshDistortMaterial
        color="#c9a84c"
        metalness={0.95}
        roughness={0.15}
        distort={0.04}
        speed={2}
      />
    </mesh>
  );
}

/* ─── Handles ─── */
function Handle({ side }: { side: "left" | "right" }) {
  const curve = useMemo(() => {
    const x = side === "left" ? -1 : 1;
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(x * 1.06, 2.06, 0),
      new THREE.Vector3(x * 1.50, 2.10, 0),
      new THREE.Vector3(x * 1.68, 1.95, 0),
      new THREE.Vector3(x * 1.60, 1.65, 0),
      new THREE.Vector3(x * 1.30, 1.50, 0),
      new THREE.Vector3(x * 0.94, 1.88, 0),
    ]);
  }, [side]);

  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, 32, 0.05, 10, false),
    [curve]
  );

  return (
    <mesh geometry={geometry} castShadow>
      <MeshDistortMaterial
        color="#c9a84c"
        metalness={0.95}
        roughness={0.15}
        distort={0.03}
        speed={1.5}
      />
    </mesh>
  );
}

/* ─── Decorative double band ─── */
function Band() {
  return (
    <group position={[0, 1.92, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.03, 0.015, 8, 64]} />
        <meshStandardMaterial
          color="#e8d48b"
          metalness={0.7}
          roughness={0.3}
          emissive="#c9a84c"
          emissiveIntensity={0.15}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.00, 0.015, 8, 64]} />
        <meshStandardMaterial
          color="#e8d48b"
          metalness={0.7}
          roughness={0.3}
          emissive="#c9a84c"
          emissiveIntensity={0.15}
        />
      </mesh>
    </group>
  );
}

/* ─── Base accent ring ─── */
function BaseRing() {
  return (
    <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.58, 0.012, 8, 64]} />
      <meshStandardMaterial
        color="#e8d48b"
        metalness={0.7}
        roughness={0.3}
        emissive="#c9a84c"
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

/* ─── Olympian purple glow ring ─── */
function OlympianRing() {
  return (
    <mesh position={[0, 2.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.05, 0.010, 8, 64]} />
      <meshStandardMaterial
        color="#c084fc"
        metalness={0.7}
        roughness={0.2}
        emissive="#c084fc"
        emissiveIntensity={0.8}
      />
    </mesh>
  );
}

/* ─── Main Trophy Group with Float ─── */
function TrophyModel() {
  const [hovered, setHovered] = useState(false);

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.2}
      floatIntensity={0.3}
      floatingRange={[-0.05, 0.05]}
    >
      <group
        scale={hovered ? 1.04 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <TrophyBody />
        <Handle side="left" />
        <Handle side="right" />
        <Band />
        <BaseRing />
        <OlympianRing />
      </group>
    </Float>
  );
}

/* ─── Exported Component ─── */
export function Trophy3D() {
  return (
    <div style={{ width: 280, height: 340, cursor: "grab" }}>
      <Canvas
        camera={{ position: [0, 1.0, 8], fov: 30 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        shadows={{ type: THREE.PCFShadowMap }}
      >
        {/* Modern lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.5}
          color="#fff8dc"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-3, 3, -3]} intensity={0.5} color="#c084fc" />
        <pointLight position={[0, -2, 3]} intensity={0.6} color="#f2c94c" />
        <pointLight position={[2, 3, 2]} intensity={0.3} color="#ffffff" />

        {/* Environment for metallic reflections */}
        <Environment resolution={512}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="circle"
              intensity={2}
              rotation-x={Math.PI / 2}
              position={[0, 5, -9]}
              scale={2}
            />
            <Lightformer
              form="circle"
              intensity={1.5}
              rotation-y={Math.PI / 2}
              position={[-5, 1, -1]}
              scale={3}
            />
            <Lightformer
              form="ring"
              intensity={1.2}
              rotation-y={-Math.PI / 2}
              position={[5, 1, -1]}
              scale={3}
            />
            <Lightformer
              form="rect"
              intensity={0.8}
              position={[0, 3, 2]}
              scale={[10, 1, 1]}
            />
          </group>
        </Environment>

        {/* Contact shadows */}
        <ContactShadows
          position={[0, -0.05, 0]}
          opacity={0.4}
          scale={6}
          blur={2.5}
          far={4}
          color="#c084fc"
        />

        {/* Orbit controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          makeDefault
          target={[0, 1.05, 0]}
        />

        <TrophyModel />
      </Canvas>
    </div>
  );
}
