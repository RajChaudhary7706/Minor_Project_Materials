"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { SceneHtml } from "./SceneHtml";
import * as THREE from "three";

interface AudioCoreContentProps {
  mode?: "hero" | "transform";
  scrollProgress?: number;
  reducedMotion?: boolean;
}

const SPEAKER_NODES = [
  { id: "SPEAKER_00", pos: [-2.45, 1.35, 0.4] as [number, number, number], color: "#0284C7" },
  { id: "SPEAKER_01", pos: [2.55, 0.9, -0.3] as [number, number, number], color: "#6D28D9" },
  { id: "SPEAKER_02", pos: [0.1, -1.95, 0.9] as [number, number, number], color: "#2563EB" },
];

const TRANSFORM_NODES = [
  { label: "Session", pos: [-2.7, 1.65, 0.5] as [number, number, number], color: "#0284C7" },
  { label: "Utterance", pos: [2.7, 1.6, -0.3] as [number, number, number], color: "#2563EB" },
  { label: "Fact", pos: [-2.6, -1.35, 0.7] as [number, number, number], color: "#059669" },
  { label: "Decision", pos: [2.7, -1.4, 0.4] as [number, number, number], color: "#6D28D9" },
  { label: "Action Item", pos: [0.0, 2.45, -0.6] as [number, number, number], color: "#0284C7" },
  { label: "Citation", pos: [0.0, -2.35, 0.6] as [number, number, number], color: "#D97706" },
];

export function AudioCoreContent({
  mode = "hero",
  scrollProgress = 0,
  reducedMotion = false,
}: AudioCoreContentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerSphereRef = useRef<THREE.Mesh>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.9 + (i % 7) * 0.22;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const freqBars = useMemo(() => {
    const bars: { angle: number; height: number }[] = [];
    const total = 36;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2;
      const height = 0.22 + Math.abs(Math.sin(i * 0.65) * 0.42);
      bars.push({ angle, height });
    }
    return bars;
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.14 + scrollProgress * Math.PI * 0.5;
      groupRef.current.position.y = Math.sin(t * 0.7) * 0.06;
    }
    if (innerSphereRef.current) {
      const scale = 1 + Math.sin(t * 2.0) * 0.03;
      innerSphereRef.current.scale.setScalar(scale);
    }
    if (outerWireRef.current) {
      outerWireRef.current.rotation.x = t * 0.18;
      outerWireRef.current.rotation.z = -t * 0.15;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.3;
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.24;
    if (ring3Ref.current) ring3Ref.current.rotation.y = -t * 0.28;
    if (particlesRef.current) {
      particlesRef.current.rotation.y = -t * 0.08;
    }
  });

  const nodes = mode === "hero" ? SPEAKER_NODES : TRANSFORM_NODES;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={1.1} color="#0284C7" />

      <group ref={groupRef}>
        <mesh ref={innerSphereRef}>
          <icosahedronGeometry args={[0.9, 4]} />
          <meshStandardMaterial
            color={mode === "hero" ? "#0284C7" : "#6D28D9"}
            roughness={0.22}
            metalness={0.35}
          />
        </mesh>

        <mesh ref={outerWireRef}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshBasicMaterial color="#4F46E5" wireframe transparent opacity={0.38} />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.65, 0.02, 16, 100]} />
          <meshBasicMaterial color="#0284C7" transparent opacity={0.75} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[2.02, 0.016, 16, 100]} />
          <meshBasicMaterial color="#6D28D9" transparent opacity={0.6} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[Math.PI / 2, -Math.PI / 6, 0]}>
          <torusGeometry args={[2.35, 0.014, 16, 100]} />
          <meshBasicMaterial color="#2563EB" transparent opacity={0.45} />
        </mesh>

        {freqBars.map((b, idx) => (
          <mesh
            key={idx}
            position={[
              Math.cos(b.angle) * 1.65,
              Math.sin(b.angle) * 1.65 * 0.5,
              Math.sin(b.angle) * 1.65 * 0.86,
            ]}
            rotation={[0, 0, b.angle]}
          >
            <boxGeometry args={[0.04, b.height, 0.04]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? "#0284C7" : "#6D28D9"}
              transparent
              opacity={0.78}
            />
          </mesh>
        ))}

        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.042} color="#0369A1" transparent opacity={0.65} sizeAttenuation />
        </points>

        {nodes.map((node, i) => {
          const label = "id" in node ? node.id : node.label;
          return (
            <group key={label}>
              <Line
                points={[[0, 0, 0], node.pos]}
                color={node.color}
                lineWidth={1.5}
                transparent
                opacity={0.65}
              />
              {mode === "transform" && i < nodes.length - 1 && (
                <Line
                  points={[node.pos, nodes[i + 1].pos]}
                  color="#64748B"
                  lineWidth={1}
                  transparent
                  opacity={0.45}
                />
              )}
              <mesh position={node.pos}>
                <sphereGeometry args={[0.16, 20, 20]} />
                <meshStandardMaterial color={node.color} roughness={0.25} metalness={0.2} />
              </mesh>
              <SceneHtml
                position={[node.pos[0], node.pos[1] + 0.34, node.pos[2]]}
                center
                distanceFactor={8}
              >
                <div className="px-2 py-0.5 rounded bg-white/95 border border-slate-300 text-[10px] font-mono font-semibold text-slate-900 whitespace-nowrap shadow-sm pointer-events-none">
                  {label}
                </div>
              </SceneHtml>
            </group>
          );
        })}
      </group>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={0.4} />
    </>
  );
}
