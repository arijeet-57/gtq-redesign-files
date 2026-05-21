"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Float,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Cyberpunk VR headset — wide wrap-around visor, side temples, top strap.
 * Built from primitives. No GLB asset required.
 */
function VRHeadset() {
  const group = useRef<THREE.Group>(null);
  const visorGlow = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const t = useRef(0);

  useFrame((_, dt) => {
    t.current += dt;
    if (group.current) {
      group.current.rotation.y += dt * (hovered ? 0.06 : 0.22);
    }
    // Subtle pulse on the visor glow
    if (visorGlow.current) {
      const m = visorGlow.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 1.6 + Math.sin(t.current * 1.6) * 0.45;
    }
  });

  // Materials
  const { shellMat, accentMat, visorMat, cyanMat, magentaMat, hazardMat, chromeMat, padMat } =
    useMemo(() => {
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: "#0c0f14",
        roughness: 0.32,
        metalness: 0.78,
        clearcoat: 0.9,
        clearcoatRoughness: 0.15,
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: "#070a0e",
        roughness: 0.45,
        metalness: 0.85,
      });
      const visorMat = new THREE.MeshPhysicalMaterial({
        color: "#020308",
        roughness: 0.05,
        metalness: 0.55,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        transmission: 0.15,
        thickness: 0.6,
        ior: 1.5,
        emissive: new THREE.Color("#00E5FF"),
        emissiveIntensity: 0.22,
      });
      const cyanMat = new THREE.MeshStandardMaterial({
        color: "#00E5FF",
        emissive: new THREE.Color("#00E5FF"),
        emissiveIntensity: 1.8,
        roughness: 0.2,
        metalness: 0.1,
      });
      const magentaMat = new THREE.MeshStandardMaterial({
        color: "#FF2BD6",
        emissive: new THREE.Color("#FF2BD6"),
        emissiveIntensity: 1.6,
        roughness: 0.25,
        metalness: 0.1,
      });
      const hazardMat = new THREE.MeshStandardMaterial({
        color: "#FF6A2C",
        emissive: new THREE.Color("#FF6A2C"),
        emissiveIntensity: 1.4,
        roughness: 0.3,
      });
      const chromeMat = new THREE.MeshPhysicalMaterial({
        color: "#1a1f29",
        roughness: 0.15,
        metalness: 1,
        clearcoat: 1,
      });
      const padMat = new THREE.MeshStandardMaterial({
        color: "#0b0d12",
        roughness: 0.9,
        metalness: 0.05,
      });
      return { shellMat, accentMat, visorMat, cyanMat, magentaMat, hazardMat, chromeMat, padMat };
    }, []);

  return (
    <group
      ref={group}
      position={[0, 0, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* ─── Main goggle body — wide, slightly curved face module ─── */}
      <RoundedBox args={[2.4, 1.05, 0.95]} radius={0.22} smoothness={6} material={shellMat} castShadow receiveShadow>
        <primitive object={shellMat} attach="material" />
      </RoundedBox>

      {/* Front bevel plate — sits a hair in front, taller in the middle */}
      <RoundedBox
        args={[2.42, 0.82, 0.05]}
        radius={0.18}
        smoothness={5}
        position={[0, 0.05, 0.5]}
        material={accentMat}
      />

      {/* ─── Wrap-around visor — large curved glass ─── */}
      <mesh position={[0, 0.02, 0.52]} material={visorMat} castShadow>
        <torusGeometry args={[1.05, 0.32, 24, 64, Math.PI * 0.62]} />
        {/* Note: rotated below */}
      </mesh>
      {/* Easier: use a flattened sphere segment as the visor */}
      <group position={[0, 0.04, 0.18]} rotation={[0, 0, 0]}>
        <mesh material={visorMat} castShadow>
          <sphereGeometry
            args={[1.18, 64, 64, Math.PI * 0.32, Math.PI * 0.36, Math.PI * 0.42, Math.PI * 0.26]}
          />
        </mesh>
        {/* Inner cyan glow band sitting against the visor */}
        <mesh
          ref={visorGlow}
          material={cyanMat}
          position={[0, 0, 0.36]}
          scale={[1.5, 0.06, 0.005]}
        >
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
        {/* Twin eye glow dots seen through the visor */}
        <mesh material={cyanMat} position={[-0.36, 0, 0.34]} scale={[0.28, 0.1, 0.005]}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
        <mesh material={cyanMat} position={[0.36, 0, 0.34]} scale={[0.28, 0.1, 0.005]}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
        {/* Animated horizontal scan line */}
        <ScanLine material={cyanMat} />
      </group>

      {/* ─── Top crown vent / brand bar ─── */}
      <RoundedBox
        args={[1.6, 0.08, 0.5]}
        radius={0.03}
        smoothness={4}
        position={[0, 0.58, 0.1]}
        material={accentMat}
      />
      {/* Cyan brand strip */}
      <mesh material={cyanMat} position={[0, 0.58, 0.36]} scale={[1.3, 0.018, 0.012]}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      {/* Magenta accent dot — cyberpunk flourish */}
      <mesh material={magentaMat} position={[0.78, 0.58, 0.38]}>
        <sphereGeometry args={[0.04, 16, 16]} />
      </mesh>

      {/* ─── Bottom chin plate ─── */}
      <RoundedBox
        args={[1.8, 0.16, 0.55]}
        radius={0.05}
        smoothness={4}
        position={[0, -0.5, 0.05]}
        material={accentMat}
      />
      {/* Mic vent grilles */}
      {[-0.45, -0.15, 0.15, 0.45].map((x, i) => (
        <mesh key={i} material={chromeMat} position={[x, -0.52, 0.31]}>
          <boxGeometry args={[0.06, 0.04, 0.04]} />
        </mesh>
      ))}

      {/* ─── Side temples — extend back to ear cups ─── */}
      {[1, -1].map((side) => (
        <group key={side} position={[1.05 * side, -0.08, -0.05]}>
          {/* Temple arm */}
          <RoundedBox
            args={[0.45, 0.5, 0.55]}
            radius={0.1}
            smoothness={4}
            position={[0.15 * side, 0, -0.05]}
            rotation={[0, side > 0 ? -0.18 : 0.18, 0]}
            material={shellMat}
          />
          {/* Cyan seam on the temple */}
          <mesh
            material={cyanMat}
            position={[0.16 * side, -0.08, 0.22]}
            rotation={[0, side > 0 ? -0.18 : 0.18, 0]}
            scale={[0.005, 0.16, 0.16]}
          >
            <boxGeometry args={[1, 1, 1]} />
          </mesh>

          {/* Ear cup */}
          <group position={[0.42 * side, -0.05, -0.3]} rotation={[0, side > 0 ? -0.25 : 0.25, 0]}>
            <mesh material={accentMat}>
              <cylinderGeometry args={[0.34, 0.32, 0.18, 32]} />
            </mesh>
            {/* Outer LED ring */}
            <mesh material={cyanMat}>
              <torusGeometry args={[0.27, 0.018, 16, 64]} />
            </mesh>
            {/* Inner pad */}
            <mesh material={padMat} position={[-0.02 * side, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.22, 0.22, 0.05, 32]} />
            </mesh>
            {/* Magenta detail nub */}
            {side < 0 && (
              <mesh material={magentaMat} position={[0.08, 0.08, 0]}>
                <boxGeometry args={[0.04, 0.04, 0.04]} />
              </mesh>
            )}
            {/* Hazard module on right side */}
            {side > 0 && (
              <group position={[0.04, -0.18, 0]}>
                <mesh material={accentMat}>
                  <boxGeometry args={[0.14, 0.18, 0.22]} />
                </mesh>
                <mesh material={hazardMat} position={[0.075, -0.04, 0]}>
                  <boxGeometry args={[0.005, 0.03, 0.05]} />
                </mesh>
              </group>
            )}
          </group>
        </group>
      ))}

      {/* ─── Top strap arc ─── */}
      <mesh material={padMat} position={[0, 0.78, -0.55]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.55, 0.06, 16, 32, Math.PI]} />
      </mesh>
      <mesh material={cyanMat} position={[0, 0.93, -0.45]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.55, 0.008, 8, 32, Math.PI]} />
      </mesh>

      {/* ─── Back module ─── */}
      <RoundedBox
        args={[0.9, 0.5, 0.3]}
        radius={0.08}
        smoothness={4}
        position={[0, 0.05, -0.85]}
        material={shellMat}
      />
      <mesh material={magentaMat} position={[0, 0.05, -1]} scale={[0.4, 0.012, 0.006]}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* ─── Lower seam glow — runs along the bottom edge of the front body ─── */}
      <mesh material={magentaMat} position={[0, -0.41, 0.5]} scale={[2.0, 0.012, 0.006]}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* ─── Cyberpunk corner accents on the visor frame ─── */}
      {[[-1.05, 0.42], [1.05, 0.42], [-1.05, -0.32], [1.05, -0.32]].map(([x, y], i) => (
        <mesh key={i} material={hazardMat} position={[x, y, 0.51]}>
          <boxGeometry args={[0.06, 0.02, 0.02]} />
        </mesh>
      ))}
    </group>
  );
}

function ScanLine({ material }: { material: THREE.Material }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const y = Math.sin(clock.elapsedTime * 1.2) * 0.18;
    ref.current.position.y = y;
  });
  return (
    <mesh ref={ref} material={material} position={[0, 0, 0.345]} scale={[1.45, 0.012, 0.004]}>
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  );
}

function Stage() {
  return (
    <>
      <color attach="background" args={["#05060a"]} />
      <fog attach="fog" args={["#05060a", 5, 12]} />

      {/* Lighting rig — cyan key from above-front, magenta rim from behind */}
      <ambientLight intensity={0.18} />
      <directionalLight position={[3, 5, 4]} intensity={0.9} color="#bfe9ff" castShadow />
      <directionalLight position={[-4, 1, -3]} intensity={0.7} color="#FF2BD6" />
      <pointLight position={[0, -1.5, 3]} intensity={0.7} color="#00E5FF" />
      <pointLight position={[2, 2, -2]} intensity={0.5} color="#FF6A2C" />

      <Suspense fallback={null}>
        <Environment preset="night" />
      </Suspense>

      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.4}>
        <VRHeadset />
      </Float>

      <Sparkles count={40} size={1.6} speed={0.3} opacity={0.7} scale={5} color="#00E5FF" />
      <Sparkles count={20} size={1.2} speed={0.25} opacity={0.5} scale={5} color="#FF2BD6" />

      <ContactShadows
        position={[0, -0.95, 0]}
        opacity={0.6}
        scale={6}
        blur={2.6}
        far={3}
      />

      {/* Floor disc with neon ring */}
      <group position={[0, -0.94, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[1.4, 1.42, 64]} />
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.001]}>
          <ringGeometry args={[1.55, 1.56, 64]} />
          <meshBasicMaterial color="#FF2BD6" toneMapped={false} transparent opacity={0.7} />
        </mesh>
      </group>
    </>
  );
}

export function HelmetModel() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [2.2, 0.4, 3.6], fov: 38 }}
      gl={{ antialias: true, alpha: false }}
      aria-label="Interactive 3D model of the Mbotics MR operator headset. Drag to rotate, scroll to zoom."
    >
      <Stage />
      <OrbitControls
        enablePan={false}
        minDistance={2.6}
        maxDistance={6.5}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.62}
        dampingFactor={0.08}
        enableDamping
      />
    </Canvas>
  );
}
