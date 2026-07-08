"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

import type { Destination } from "@/types";

const R = 1.6;

/** Convertit lat/lng en position 3D sur la sphère. */
function toVector3(lat: number, lng: number, radius = R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function Marker({
  destination,
  active,
  onHover,
}: {
  destination: Destination;
  active: boolean;
  onHover: (slug: string | null) => void;
}) {
  const pos = useMemo(() => toVector3(destination.lat, destination.lng, R + 0.02), [destination]);
  return (
    <group position={pos}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(destination.slug);
        }}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[active ? 0.055 : 0.035, 16, 16]} />
        <meshBasicMaterial color={active ? "#e08a3c" : "#d9a441"} />
      </mesh>
      {active && (
        <Html distanceFactor={6} zIndexRange={[10, 0]}>
          <div className="pointer-events-none -translate-y-8 whitespace-nowrap rounded-full border border-couchant/60 bg-nuit/90 px-3 py-1 text-[11px] uppercase tracking-widest text-sable backdrop-blur">
            {destination.name}
          </div>
        </Html>
      )}
    </group>
  );
}

function Globe({
  destinations,
  hovered,
  onHover,
}: {
  destinations: Destination[];
  hovered: string | null;
  onHover: (slug: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current && !hovered) group.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={group} rotation={[0.35, 2.2, 0]}>
      {/* sphère océan */}
      <mesh>
        <sphereGeometry args={[R, 64, 64]} />
        <meshStandardMaterial color="#0e2c3d" roughness={0.85} metalness={0.1} />
      </mesh>
      {/* maillage géodésique doré */}
      <Icosahedron args={[R + 0.008, 4]}>
        <meshBasicMaterial color="#1e5566" wireframe transparent opacity={0.45} />
      </Icosahedron>
      {/* halo */}
      <mesh>
        <sphereGeometry args={[R + 0.12, 48, 48]} />
        <meshBasicMaterial color="#3a9d9d" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      {destinations.map((d) => (
        <Marker key={d.slug} destination={d} active={hovered === d.slug} onHover={onHover} />
      ))}
    </group>
  );
}

export function Globe3D({ destinations }: { destinations: Destination[] }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="size-full">
      <Canvas camera={{ position: [0, 0.6, 4.6], fov: 42 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 2, 4]} intensity={2} color="#efe4d0" />
        <pointLight position={[-4, -2, -3]} intensity={2} color="#e08a3c" />
        <Suspense fallback={null}>
          <Globe destinations={destinations} hovered={hovered} onHover={setHovered} />
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.6}
        />
      </Canvas>
    </div>
  );
}
