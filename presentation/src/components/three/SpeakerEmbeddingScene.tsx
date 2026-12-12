"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import { SceneHtml } from "./SceneHtml";
import * as THREE from "three";
import { TIMELINE_SEGMENTS_3D, TimelineSegment3D } from "@/data/sceneData";

export type { TimelineSegment3D };
export { TIMELINE_SEGMENTS_3D };

interface EmbeddingPoint {
  id: string;
  baseCluster: 0 | 1 | 2;
  pos: [number, number, number];
}

const EMBEDDING_POINTS: EmbeddingPoint[] = [
  { id: "p1", baseCluster: 0, pos: [-1.7, 0.9, 0.4] },
  { id: "p2", baseCluster: 0, pos: [-1.4, 1.2, -0.1] },
  { id: "p3", baseCluster: 0, pos: [-1.9, 0.6, 0.1] },
  { id: "p4", baseCluster: 0, pos: [-1.3, 0.7, 0.5] },
  { id: "p5", baseCluster: 0, pos: [-1.6, 1.1, 0.2] },
  { id: "p6", baseCluster: 1, pos: [1.5, 0.8, -0.5] },
  { id: "p7", baseCluster: 1, pos: [1.8, 0.5, -0.2] },
  { id: "p8", baseCluster: 1, pos: [1.3, 1.1, -0.6] },
  { id: "p9", baseCluster: 1, pos: [1.6, 0.9, -0.1] },
  { id: "p10", baseCluster: 1, pos: [1.9, 0.7, -0.4] },
  { id: "p11", baseCluster: 2, pos: [0.4, -1.1, 0.8] },
  { id: "p12", baseCluster: 2, pos: [0.7, -1.3, 0.5] },
  { id: "p13", baseCluster: 2, pos: [0.2, -0.9, 1.1] },
  { id: "p14", baseCluster: 2, pos: [0.6, -1.0, 0.9] },
];

export type ThresholdRegime = "tight" | "tuned" | "loose";

export function SpeakerEmbeddingContent({
  regime = "tuned",
  reducedMotion = false,
}: {
  regime: ThresholdRegime;
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.25;
  });

  const getColor = (pt: EmbeddingPoint, idx: number) => {
    if (regime === "tight" && pt.baseCluster === 0 && idx % 2 === 1) return "#D97706";
    if (regime === "loose" && pt.baseCluster === 2) return "#6D28D9";
    const palette = ["#0284C7", "#6D28D9", "#2563EB"];
    return palette[pt.baseCluster];
  };

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color="#ffffff" />

      <group ref={groupRef}>
        <Line points={[[-2.6, 0, 0], [2.6, 0, 0]]} color="#94A3B8" opacity={0.6} transparent lineWidth={1} />
        <Line points={[[0, -2.2, 0], [0, 2.2, 0]]} color="#94A3B8" opacity={0.6} transparent lineWidth={1} />
        <Line points={[[0, 0, -2.2], [0, 0, 2.2]]} color="#94A3B8" opacity={0.6} transparent lineWidth={1} />

        {EMBEDDING_POINTS.map((pt, idx) => {
          const color = getColor(pt, idx);
          return (
            <mesh key={pt.id} position={pt.pos}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
            </mesh>
          );
        })}

        <SceneHtml position={[-1.4, 1.55, 0.2]} center distanceFactor={7}>
          <span className="px-2 py-0.5 rounded bg-white/95 border border-sky-400 text-[10px] font-mono font-semibold text-sky-800 whitespace-nowrap shadow-sm">
            SPEAKER_00 {regime === "tight" ? "(Over-split)" : ""}
          </span>
        </SceneHtml>
        <SceneHtml position={[1.4, 1.45, -0.3]} center distanceFactor={7}>
          <span className="px-2 py-0.5 rounded bg-white/95 border border-violet-400 text-[10px] font-mono font-semibold text-violet-800 whitespace-nowrap shadow-sm">
            SPEAKER_01
          </span>
        </SceneHtml>
        <SceneHtml position={[0.5, -1.65, 0.8]} center distanceFactor={7}>
          <span className="px-2 py-0.5 rounded bg-white/95 border border-blue-400 text-[10px] font-mono font-semibold text-blue-800 whitespace-nowrap shadow-sm">
            {regime === "loose" ? "Over-merged → SPEAKER_01" : "SPEAKER_02"}
          </span>
        </SceneHtml>
      </group>

      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

export function SpeakerTimeline3DContent({
  selectedSegmentId,
  onSelectSegment,
}: {
  selectedSegmentId: string;
  onSelectSegment: (seg: TimelineSegment3D) => void;
}) {
  const trackY: Record<TimelineSegment3D["speaker"], number> = {
    SPEAKER_00: 1.0,
    SPEAKER_01: 0.0,
    SPEAKER_02: -1.0,
  };
  const trackColor: Record<TimelineSegment3D["speaker"], string> = {
    SPEAKER_00: "#0284C7",
    SPEAKER_01: "#6D28D9",
    SPEAKER_02: "#2563EB",
  };

  const ratioToX = (r: number) => r * 5.6 - 2.8;

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} color="#ffffff" />

      <group rotation={[0.1, -0.15, 0]}>
        {(["SPEAKER_00", "SPEAKER_01", "SPEAKER_02"] as const).map((spk) => (
          <group key={spk}>
            <Line
              points={[
                [-2.8, trackY[spk], 0],
                [2.8, trackY[spk], 0],
              ]}
              color="#94A3B8"
              opacity={0.65}
              transparent
              lineWidth={1.2}
            />
            <SceneHtml position={[-3.35, trackY[spk], 0]} center distanceFactor={8}>
              <span className="px-1.5 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono font-semibold text-slate-700 whitespace-nowrap">
                {spk}
              </span>
            </SceneHtml>
          </group>
        ))}

        <SceneHtml position={[-2.7, -1.65, 0]} center distanceFactor={8}>
          <span className="text-[10px] font-mono font-semibold text-slate-600">t_start</span>
        </SceneHtml>
        <SceneHtml position={[2.7, -1.65, 0]} center distanceFactor={8}>
          <span className="text-[10px] font-mono font-semibold text-slate-600">t_end</span>
        </SceneHtml>

        {TIMELINE_SEGMENTS_3D.map((seg) => {
          const x1 = ratioToX(seg.startRatio);
          const x2 = ratioToX(seg.endRatio);
          const width = Math.max(0.25, x2 - x1);
          const cx = (x1 + x2) / 2;
          const isSelected = seg.id === selectedSegmentId;
          const color = seg.overlap ? "#D97706" : trackColor[seg.speaker];

          return (
            <mesh
              key={seg.id}
              position={[cx, trackY[seg.speaker], isSelected ? 0.25 : 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSegment(seg);
              }}
            >
              <boxGeometry args={[width, 0.42, isSelected ? 0.36 : 0.24]} />
              <meshStandardMaterial color={color} roughness={0.28} metalness={0.2} />
            </mesh>
          );
        })}
      </group>

      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}
