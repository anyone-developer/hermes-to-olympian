"use client";

import { useRef, useMemo, useState, useCallback, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ─── Unified trophy body — one continuous LatheGeometry ───
   Base → stem → knop → stem → bowl → rim → inner wall → inner floor */
function TrophyBody() {
  const geometry = useMemo(() => {
    const p: [number, number][] = [
      // ── Base foot ──
      [0.00, 0.00],
      [0.60, 0.00],
      [0.62, 0.02],
      [0.60, 0.05],
      [0.55, 0.08],
      [0.40, 0.15],
      [0.28, 0.22],
      [0.18, 0.30],
      // ── Stem ──
      [0.10, 0.40],
      [0.08, 0.55],
      [0.07, 0.70],
      // ── Knop ──
      [0.10, 0.78],
      [0.14, 0.85],
      [0.15, 0.90],
      [0.14, 0.95],
      [0.10, 1.02],
      // ── Upper stem ──
      [0.08, 1.10],
      [0.07, 1.20],
      // ── Junction ──
      [0.08, 1.28],
      [0.12, 1.35],
      // ── Bowl ──
      [0.22, 1.45],
      [0.36, 1.55],
      [0.50, 1.63],
      [0.64, 1.70],
      [0.76, 1.76],
      [0.86, 1.82],
      [0.94, 1.88],
      [1.00, 1.94],
      [1.04, 2.00],
      // ── Rim ──
      [1.06, 2.05],
      [1.07, 2.08],
      [1.06, 2.10],
      [1.04, 2.11],
      [1.00, 2.10],
      // ── Inner wall ──
      [0.94, 2.06],
      [0.86, 2.00],
      [0.76, 1.94],
      [0.64, 1.88],
      [0.50, 1.80],
      [0.36, 1.72],
      [0.22, 1.63],
      [0.12, 1.52],
      [0.05, 1.40],
      [0.00, 1.36],
    ];
    return new THREE.LatheGeometry(
      p.map(([r, y]) => new THREE.Vector2(r, y)),
      64
    );
  }, []);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#c9a84c" metalness={0.92} roughness={0.18} />
    </mesh>
  );
}

/* ─── Handles — attached flush to the bowl surface ─── */
function Handle({ side }: { side: "left" | "right" }) {
  const curve = useMemo(() => {
    const x = side === "left" ? -1 : 1;
    // Upper attachment: on the rim flare  (r≈1.06, y≈2.06)
    // Lower attachment: mid-bowl          (r≈0.94, y≈1.88)
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(x * 1.06, 2.06, 0),   // top: flush with rim
      new THREE.Vector3(x * 1.50, 2.10, 0),   // outward arc
      new THREE.Vector3(x * 1.68, 1.95, 0),   // peak
      new THREE.Vector3(x * 1.60, 1.65, 0),   // curve down
      new THREE.Vector3(x * 1.30, 1.50, 0),   // inward
      new THREE.Vector3(x * 0.94, 1.88, 0),   // bottom: flush with bowl
    ]);
  }, [side]);

  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, 32, 0.05, 10, false),
    [curve]
  );

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#c9a84c" metalness={0.92} roughness={0.18} />
    </mesh>
  );
}

/* ─── Decorative double band on the bowl ─── */
function Band() {
  return (
    <group position={[0, 1.92, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.03, 0.015, 8, 64]} />
        <meshStandardMaterial color="#e8d48b" metalness={0.7} roughness={0.3} emissive="#c9a84c" emissiveIntensity={0.15} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.00, 0.015, 8, 64]} />
        <meshStandardMaterial color="#e8d48b" metalness={0.7} roughness={0.3} emissive="#c9a84c" emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

/* ─── Base accent ring ─── */
function BaseRing() {
  return (
    <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.58, 0.012, 8, 64]} />
      <meshStandardMaterial color="#e8d48b" metalness={0.7} roughness={0.3} emissive="#c9a84c" emissiveIntensity={0.1} />
    </mesh>
  );
}

/* ─── Olympian purple glow ring ─── */
function OlympianRing() {
  return (
    <mesh position={[0, 2.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.05, 0.010, 8, 64]} />
      <meshStandardMaterial color="#c084fc" metalness={0.7} roughness={0.2} emissive="#c084fc" emissiveIntensity={0.5} />
    </mesh>
  );
}

/* ─── Camera that looks at the trophy center ─── */
function CameraRig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(0, -1.05, 0);
    camera.updateProjectionMatrix();
  }, [camera]);
  return null;
}

/* ─── Procedural environment for metallic reflections ─── */
function SceneSetup() {
  const { scene, gl } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(50, 32, 32);
    const envMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        topColor: { value: new THREE.Color(0x1a1a2e) },
        bottomColor: { value: new THREE.Color(0x041c1c) },
        midColor: { value: new THREE.Color(0x2a1a0a) },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPos.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        uniform vec3 midColor;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition).y;
          vec3 color = mix(bottomColor, midColor, smoothstep(-1.0, 0.0, h));
          color = mix(color, topColor, smoothstep(0.0, 1.0, h));
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });
    envScene.add(new THREE.Mesh(envGeo, envMat));

    const spotGeo = new THREE.SphereGeometry(3, 8, 8);
    const s1 = new THREE.Mesh(spotGeo, new THREE.MeshBasicMaterial({ color: 0xf2c94c }));
    s1.position.set(12, 18, 12);
    envScene.add(s1);
    const s2 = new THREE.Mesh(spotGeo, new THREE.MeshBasicMaterial({ color: 0xc084fc }));
    s2.position.set(-12, 12, -12);
    envScene.add(s2);
    const s3 = new THREE.Mesh(spotGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }));
    s3.position.set(0, 20, -5);
    envScene.add(s3);

    const envTexture = pmrem.fromScene(envScene, 0.04).texture;
    scene.environment = envTexture;
    envScene.clear();
    pmrem.dispose();

    return () => { envTexture.dispose(); };
  }, [scene, gl]);

  return null;
}

/* ─── Main Trophy Group ─── */
function TrophyModel() {
  const groupRef = useRef<THREE.Group>(null!);
  const dragging = useRef(false);
  const prevPointer = useRef({ x: 0, y: 0 });
  const rotVel = useRef({ x: 0, y: 0 });
  const elapsed = useRef(0);
  const [hovered, setHovered] = useState(false);

  const onPointerDown = useCallback((e: { pointer: { x: number; y: number }; button?: number; stopPropagation: () => void }) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging.current = true;
    prevPointer.current = { x: e.pointer.x, y: e.pointer.y };
    rotVel.current = { x: 0, y: 0 };
    e.stopPropagation();
  }, []);

  const onPointerUp = useCallback(() => { dragging.current = false; }, []);

  const onPointerMove = useCallback((e: { pointer: { x: number; y: number } }) => {
    if (!dragging.current) return;
    const dx = e.pointer.x - prevPointer.current.x;
    const dy = e.pointer.y - prevPointer.current.y;
    rotVel.current = { x: dy * 2, y: dx * 2 };
    prevPointer.current = { x: e.pointer.x, y: e.pointer.y };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    elapsed.current += delta;
    const t = elapsed.current;

    if (dragging.current) {
      // Apply drag rotation — both axes
      groupRef.current.rotation.y += rotVel.current.y;
      groupRef.current.rotation.x += rotVel.current.x;
      // Clamp vertical rotation to avoid flipping
      groupRef.current.rotation.x = Math.max(-0.8, Math.min(0.8, groupRef.current.rotation.x));
    } else {
      // Auto-rotate slowly + decay velocity
      groupRef.current.rotation.y += delta * 0.3;
      rotVel.current.x *= 0.92;
      rotVel.current.y *= 0.92;
      groupRef.current.rotation.x += rotVel.current.x;
      groupRef.current.rotation.y += rotVel.current.y;
      // Settle X back to slight downward tilt
      groupRef.current.rotation.x += (0.15 - groupRef.current.rotation.x) * 0.03;
    }

    // Float
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.08 - 1.05;
  });

  return (
    <group
      ref={groupRef}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerMove={onPointerMove}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => { setHovered(false); dragging.current = false; }}
      scale={hovered ? 1.06 : 1}
    >
      <TrophyBody />
      <Handle side="left" />
      <Handle side="right" />
      <Band />
      <BaseRing />
      <OlympianRing />
    </group>
  );
}

/* ─── Exported Component ─── */
export function Trophy3D() {
  return (
    <div style={{ width: 240, height: 300, cursor: "grab" }}>
      <Canvas
        camera={{ position: [0, -0.5, 6], fov: 32 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <SceneSetup />
        <CameraRig />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#fff8dc" />
        <directionalLight position={[-3, 3, -3]} intensity={0.5} color="#c084fc" />
        <pointLight position={[0, -2, 3]} intensity={0.6} color="#f2c94c" />
        <pointLight position={[2, 3, 2]} intensity={0.3} color="#ffffff" />
        <TrophyModel />
      </Canvas>
    </div>
  );
}
