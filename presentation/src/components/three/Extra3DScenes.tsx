"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { SceneHtml } from "./SceneHtml";
import * as THREE from "three";

const BRANCH_NODES_3D = [
  { id: "main", label: "main", pos: [-2.1, 0.9, 0.2] as [number, number, number], color: "#64748B" },
  { id: "feature", label: "feature", pos: [-1.1, -0.7, 0.6] as [number, number, number], color: "#2563EB" },
  { id: "ai-layer", label: "AI_Layer", pos: [0.0, 1.2, -0.2] as [number, number, number], color: "#6D28D9" },
  { id: "dsp", label: "codex/dsp", pos: [0.2, -1.2, 0.4] as [number, number, number], color: "#0284C7" },
  { id: "integrate", label: "integrate/unified", pos: [1.9, 0.0, 0.1] as [number, number, number], color: "#059669" },
];

export function BranchConstellation3DContent({
  activeBranchId,
  onSelectBranch,
  reducedMotion = false,
}: {
  activeBranchId: string;
  onSelectBranch: (id: string) => void;
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.22) * 0.2;
  });

  const links: [[number, number, number], [number, number, number]][] = [
    [BRANCH_NODES_3D[0].pos, BRANCH_NODES_3D[1].pos],
    [BRANCH_NODES_3D[1].pos, BRANCH_NODES_3D[2].pos],
    [BRANCH_NODES_3D[0].pos, BRANCH_NODES_3D[3].pos],
    [BRANCH_NODES_3D[2].pos, BRANCH_NODES_3D[4].pos],
    [BRANCH_NODES_3D[3].pos, BRANCH_NODES_3D[4].pos],
  ];

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />
      <group ref={groupRef}>
        {links.map((pts, i) => (
          <Line key={i} points={pts} color="#94A3B8" lineWidth={1.6} transparent opacity={0.75} />
        ))}
        {BRANCH_NODES_3D.map((b) => {
          const active = b.id === activeBranchId;
          return (
            <group key={b.id} position={b.pos}>
              <mesh
                scale={active ? 1.32 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectBranch(b.id);
                }}
              >
                <dodecahedronGeometry args={[0.34, 0]} />
                <meshStandardMaterial color={b.color} roughness={0.28} metalness={0.25} />
              </mesh>
              <SceneHtml position={[0, 0.56, 0]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelectBranch(b.id)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold whitespace-nowrap border shadow-sm ${
                    active
                      ? "bg-sky-600 border-sky-700 text-white"
                      : "bg-white/95 border-slate-300 text-slate-700 hover:text-slate-900"
                  }`}
                >
                  {b.label}
                </button>
              </SceneHtml>
            </group>
          );
        })}
      </group>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

export function MixtureWaves3DContent({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const bars = useMemo(() => {
    const arr: { x: number; z: number; h: number; color: string }[] = [];
    for (let i = 0; i < 28; i++) {
      const x = (i - 13.5) * 0.22;
      arr.push({
        x,
        z: 0.7,
        h: 0.35 + Math.abs(Math.sin(i * 0.55)) * 1.1,
        color: "#0284C7",
      });
      arr.push({
        x,
        z: -0.7,
        h: 0.3 + Math.abs(Math.cos(i * 0.45)) * 1.0,
        color: "#6D28D9",
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.16;
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color="#ffffff" />
      <group ref={groupRef}>
        {bars.map((b, idx) => (
          <mesh key={idx} position={[b.x, 0, b.z]}>
            <boxGeometry args={[0.1, b.h, 0.1]} />
            <meshStandardMaterial color={b.color} roughness={0.3} transparent opacity={0.88} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.75, 0]}>
          <ringGeometry args={[1.5, 2.7, 48]} />
          <meshBasicMaterial color="#CBD5E1" transparent opacity={0.65} side={THREE.DoubleSide} />
        </mesh>
        <SceneHtml position={[0, 1.35, 0.7]} center distanceFactor={8}>
          <span className="px-2 py-0.5 rounded bg-white/95 border border-sky-400 text-[10px] font-mono font-semibold text-sky-800 whitespace-nowrap shadow-sm">
            s₁[n] + s₂[n] + n[n]
          </span>
        </SceneHtml>
      </group>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

const ARCH_PRISMS = [
  { id: "input", label: "A. Input", pos: [-2.3, 0.45, 0] as [number, number, number], color: "#2563EB" },
  { id: "dsp", label: "B. DSP", pos: [-1.15, -0.45, 0.35] as [number, number, number], color: "#0284C7" },
  { id: "ai", label: "C. AI Layer", pos: [0.0, 0.45, 0.2] as [number, number, number], color: "#6D28D9" },
  { id: "storage", label: "D. Storage", pos: [1.15, -0.45, -0.2] as [number, number, number], color: "#059669" },
  { id: "interfaces", label: "E. Interfaces", pos: [2.3, 0.45, 0] as [number, number, number], color: "#0284C7" },
];

export function ArchitectureFlow3DContent({
  selectedNodeId,
  onSelectNode,
  reducedMotion = false,
}: {
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  reducedMotion?: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !pulseRef.current) return;
    const t = (state.clock.getElapsedTime() * 0.28) % 1;
    const idx = Math.min(ARCH_PRISMS.length - 2, Math.floor(t * (ARCH_PRISMS.length - 1)));
    const localT = t * (ARCH_PRISMS.length - 1) - idx;
    const a = ARCH_PRISMS[idx].pos;
    const b = ARCH_PRISMS[idx + 1].pos;
    pulseRef.current.position.set(
      a[0] + (b[0] - a[0]) * localT,
      a[1] + (b[1] - a[1]) * localT,
      a[2] + (b[2] - a[2]) * localT
    );
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[0, 5, 5]} intensity={1.3} color="#ffffff" />

      {ARCH_PRISMS.slice(0, -1).map((p, i) => (
        <Line key={p.id} points={[p.pos, ARCH_PRISMS[i + 1].pos]} color="#64748B" lineWidth={1.6} transparent opacity={0.7} />
      ))}

      <mesh ref={pulseRef} position={ARCH_PRISMS[0].pos}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshBasicMaterial color="#0284C7" />
      </mesh>

      {ARCH_PRISMS.map((p) => {
        const active = p.id === selectedNodeId;
        return (
          <group key={p.id} position={p.pos}>
            <mesh
              scale={active ? 1.25 : 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(p.id);
              }}
            >
              <boxGeometry args={[0.7, 0.7, 0.7]} />
              <meshStandardMaterial color={p.color} roughness={0.25} metalness={0.25} />
            </mesh>
            <SceneHtml position={[0, 0.68, 0]} center distanceFactor={8}>
              <button
                type="button"
                onClick={() => onSelectNode(p.id)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold whitespace-nowrap border shadow-sm ${
                  active
                    ? "bg-sky-600 border-sky-700 text-white"
                    : "bg-white/95 border-slate-300 text-slate-700 hover:text-slate-900"
                }`}
              >
                {p.label}
              </button>
            </SceneHtml>
          </group>
        );
      })}
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

const STACK_LAYERS = [
  { id: "nextjs", label: "Next.js 16 UI (:3000)", y: 1.35, color: "#0284C7" },
  { id: "fastapi", label: "FastAPI Root (:8005)", y: 0.65, color: "#2563EB" },
  { id: "pipeline", label: "AI Pipeline (src/ai_layer)", y: -0.05, color: "#6D28D9" },
  { id: "cli", label: "CLI & DSP Viewer (:5092)", y: -0.75, color: "#059669" },
  { id: "dsp-web", label: "DSP & Overlap Lab (src/dsp)", y: -1.45, color: "#D97706" },
];

export function InterfaceStack3DContent({
  activeTab,
  onSelectTab,
  reducedMotion = false,
}: {
  activeTab: string;
  onSelectTab: (id: string) => void;
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.2;
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />
      <group ref={groupRef} rotation={[0.2, -0.35, 0]}>
        {STACK_LAYERS.map((layer) => {
          const active = layer.id === activeTab;
          return (
            <group key={layer.id} position={[0, layer.y, 0]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTab(layer.id);
                }}
              >
                <boxGeometry args={[3.4, 0.24, 1.9]} />
                <meshStandardMaterial
                  color={layer.color}
                  roughness={0.3}
                  transparent
                  opacity={active ? 0.92 : 0.58}
                />
              </mesh>
              <SceneHtml position={[0, 0, 1.05]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelectTab(layer.id)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold whitespace-nowrap border shadow-sm ${
                    active
                      ? "bg-sky-600 border-sky-700 text-white"
                      : "bg-white/95 border-slate-300 text-slate-700 hover:text-slate-900"
                  }`}
                >
                  {layer.label}
                </button>
              </SceneHtml>
            </group>
          );
        })}
      </group>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

export function VerificationRing3DContent({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const r3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (r1.current) r1.current.rotation.z = t * 0.28;
    if (r2.current) r2.current.rotation.x = t * 0.22;
    if (r3.current) r3.current.rotation.y = -t * 0.25;
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />

      <mesh ref={r1}>
        <torusGeometry args={[1.9, 0.08, 20, 96, Math.PI * 1.92]} />
        <meshStandardMaterial color="#059669" roughness={0.3} />
      </mesh>
      <mesh ref={r2} rotation={[0.6, 0.3, 0]}>
        <torusGeometry args={[1.45, 0.06, 20, 96, Math.PI * 1.85]} />
        <meshStandardMaterial color="#0284C7" roughness={0.3} />
      </mesh>
      <mesh ref={r3} rotation={[-0.4, 0.5, 0]}>
        <torusGeometry args={[1.0, 0.05, 20, 80]} />
        <meshStandardMaterial color="#6D28D9" roughness={0.3} />
      </mesh>

      <SceneHtml position={[0, 0, 0]} center distanceFactor={8}>
        <div className="px-3 py-1.5 rounded-xl bg-white/95 border border-emerald-400 text-center font-mono shadow-sm pointer-events-none">
          <div className="text-sm font-bold text-emerald-700">460 / 468</div>
          <div className="text-[9px] text-slate-600">PYTEST PASSES</div>
        </div>
      </SceneHtml>
      <SceneHtml position={[-1.4, 1.5, 0]} center distanceFactor={8}>
        <span className="px-2 py-0.5 rounded bg-white/95 border border-sky-400 text-[10px] font-mono font-semibold text-sky-800 whitespace-nowrap shadow-sm">
          241 Py Compiled
        </span>
      </SceneHtml>
      <SceneHtml position={[1.4, -1.4, 0]} center distanceFactor={8}>
        <span className="px-2 py-0.5 rounded bg-white/95 border border-amber-400 text-[10px] font-mono font-semibold text-amber-800 whitespace-nowrap shadow-sm">
          13 Routes · HTTP 200
        </span>
      </SceneHtml>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

export function RoadmapHelix3DContent({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const items = useMemo(() => {
    const colors = ["#0284C7", "#6D28D9", "#2563EB", "#059669", "#D97706", "#DB2777"];
    return Array.from({ length: 22 }).map((_, i) => {
      const angle = i * 0.58;
      const y = (i - 10.5) * 0.19;
      return {
        id: i + 1,
        pos: [Math.cos(angle) * 1.45, y, Math.sin(angle) * 1.45] as [number, number, number],
        color: colors[i % colors.length],
      };
    });
  }, []);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.22;
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color="#ffffff" />
      <group ref={groupRef}>
        <Line points={items.map((it) => it.pos)} color="#94A3B8" lineWidth={1.4} transparent opacity={0.7} />
        {items.map((it) => (
          <mesh key={it.id} position={it.pos}>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color={it.color} roughness={0.28} metalness={0.2} />
          </mesh>
        ))}
      </group>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}
