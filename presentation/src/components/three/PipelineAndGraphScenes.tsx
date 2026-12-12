"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { SceneHtml } from "./SceneHtml";
import * as THREE from "three";
import { KNOWLEDGE_NODES_3D, GraphNode3D } from "@/data/sceneData";

export type { GraphNode3D };
export { KNOWLEDGE_NODES_3D };

export function SixStagePipeline3DContent({
  activeStage,
  onSelectStage,
  reducedMotion = false,
}: {
  activeStage: number;
  onSelectStage: (stage: number) => void;
  reducedMotion?: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const stages = useMemo(
    () => [
      { stage: 1, label: "1. Ingestion / STT", pos: [-2.9, 0.7, 0] as [number, number, number], color: "#0284C7" },
      { stage: 2, label: "2. Speaker Verify", pos: [-1.7, -0.6, 0.4] as [number, number, number], color: "#2563EB" },
      { stage: 3, label: "3. Extraction", pos: [-0.55, 0.7, 0.2] as [number, number, number], color: "#6D28D9" },
      { stage: 4, label: "4. Memory Graph", pos: [0.6, -0.6, -0.2] as [number, number, number], color: "#0284C7" },
      { stage: 5, label: "5. Summarizer", pos: [1.75, 0.7, 0.3] as [number, number, number], color: "#059669" },
      { stage: 6, label: "6. Evidence RAG", pos: [2.9, -0.2, 0] as [number, number, number], color: "#6D28D9" },
    ],
    []
  );

  useFrame((state) => {
    if (reducedMotion || !pulseRef.current) return;
    const t = (state.clock.getElapsedTime() * 0.22) % 1;
    const idx = Math.min(stages.length - 2, Math.floor(t * (stages.length - 1)));
    const localT = t * (stages.length - 1) - idx;
    const a = stages[idx].pos;
    const b = stages[idx + 1].pos;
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

      {stages.slice(0, -1).map((s, idx) => (
        <Line key={s.stage} points={[s.pos, stages[idx + 1].pos]} color="#64748B" lineWidth={1.6} transparent opacity={0.7} />
      ))}

      <mesh ref={pulseRef} position={stages[0].pos}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshBasicMaterial color="#0284C7" />
      </mesh>

      {stages.map((s) => {
        const active = s.stage === activeStage;
        return (
          <group key={s.stage} position={s.pos}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectStage(s.stage);
              }}
              scale={active ? 1.25 : 1}
            >
              <octahedronGeometry args={[0.36, 0]} />
              <meshStandardMaterial color={s.color} roughness={0.25} metalness={0.3} />
            </mesh>
            <SceneHtml position={[0, 0.62, 0]} center distanceFactor={8}>
              <button
                type="button"
                onClick={() => onSelectStage(s.stage)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold whitespace-nowrap border shadow-sm transition ${
                  active
                    ? "bg-sky-600 border-sky-700 text-white"
                    : "bg-white/95 border-slate-300 text-slate-700 hover:text-slate-900"
                }`}
              >
                {s.label}
              </button>
            </SceneHtml>
          </group>
        );
      })}

      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

const KNOWLEDGE_EDGES_3D: Array<{ from: string; to: string; rel: string; color: string }> = [
  { from: "ws", to: "proj", rel: "SCOPES", color: "#2563EB" },
  { from: "proj", to: "sess", rel: "CONTAINS", color: "#0284C7" },
  { from: "sess", to: "utt", rel: "RECORDS", color: "#0284C7" },
  { from: "spk", to: "utt", rel: "SPOKE", color: "#6D28D9" },
  { from: "utt", to: "fact", rel: "NOVEL", color: "#059669" },
  { from: "utt", to: "dec_new", rel: "ELABORATE", color: "#2563EB" },
  { from: "dec_new", to: "dec_old", rel: "SUPERSEDE", color: "#6D28D9" },
];

export function KnowledgeGraph3DContent({
  selectedNodeId,
  onSelectNode,
  reducedMotion = false,
}: {
  selectedNodeId: string;
  onSelectNode: (node: GraphNode3D) => void;
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const nodeMap = useMemo(
    () => Object.fromEntries(KNOWLEDGE_NODES_3D.map((n) => [n.id, n])),
    []
  );

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.2;
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />

      <group ref={groupRef}>
        {KNOWLEDGE_EDGES_3D.map((e, i) => {
          const a = nodeMap[e.from];
          const b = nodeMap[e.to];
          if (!a || !b) return null;
          return (
            <Line key={i} points={[a.pos, b.pos]} color={e.color} lineWidth={1.6} transparent opacity={0.7} />
          );
        })}

        {KNOWLEDGE_NODES_3D.map((n) => {
          const active = n.id === selectedNodeId;
          return (
            <group key={n.id} position={n.pos}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectNode(n);
                }}
                scale={active ? 1.3 : 1}
              >
                <sphereGeometry args={[0.24, 20, 20]} />
                <meshStandardMaterial color={n.color} roughness={0.28} metalness={0.2} />
              </mesh>
              <SceneHtml position={[0, 0.4, 0]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelectNode(n)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold whitespace-nowrap border shadow-sm ${
                    active
                      ? "bg-sky-600 border-sky-700 text-white"
                      : "bg-white/95 border-slate-300 text-slate-700 hover:text-slate-900"
                  }`}
                >
                  {n.label}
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

export function Experiments3DBarsContent({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const bars = [
    { label: "Fallback (0ms)", val: 49.57, x: -2.2, color: "#D97706" },
    { label: "Learned (0ms)", val: 5.99, x: -1.1, color: "#0284C7" },
    { label: "Sherpa ES2005a", val: 30.45, x: 0.0, color: "#2563EB" },
    { label: "Nemotron ES2005a", val: 18.93, x: 1.1, color: "#6D28D9" },
    { label: "NOTSOFAR 7ch", val: 9.66, x: 2.2, color: "#059669" },
  ];

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.14;
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />
      <group ref={groupRef} position={[0, -1.2, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[6.4, 2.5]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.85} />
        </mesh>
        {bars.map((b) => {
          const h = (b.val / 50) * 2.5;
          return (
            <group key={b.label} position={[b.x, 0, 0]}>
              <mesh position={[0, h / 2, 0]}>
                <boxGeometry args={[0.56, h, 0.56]} />
                <meshStandardMaterial color={b.color} roughness={0.28} metalness={0.18} />
              </mesh>
              <SceneHtml position={[0, h + 0.38, 0]} center distanceFactor={8}>
                <div className="px-1.5 py-0.5 rounded bg-white/95 border border-slate-300 text-[10px] font-mono text-slate-900 whitespace-nowrap text-center shadow-sm">
                  <div className="text-sky-700 font-bold">{b.val}% DER</div>
                  <div className="text-[9px] text-slate-600">{b.label}</div>
                </div>
              </SceneHtml>
            </group>
          );
        })}
      </group>
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}
