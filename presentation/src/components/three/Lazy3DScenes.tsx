"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { TimelineSegment3D, GraphNode3D } from "@/data/sceneData";
import { AudioCoreFallback } from "./Fallbacks";

function LoadingBox({ label }: { label: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-slate-100/80 font-mono text-xs text-slate-600">
      {label}
    </div>
  );
}

export const LazyAudioCoreScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { AudioCoreContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./AudioCoreScene"),
    ]);
    return function DynamicAudioCore({
      mode = "hero",
      scrollProgress = 0,
      liteMode,
      reducedMotion,
    }: {
      mode?: "hero" | "transform";
      scrollProgress?: number;
      liteMode: boolean;
      reducedMotion: boolean;
    }) {
      return (
        <SceneCanvas
          liteMode={liteMode}
          alwaysActive
          cameraPosition={[0, 0, mode === "hero" ? 8.4 : 8.2]}
          fallback={<AudioCoreFallback mode={mode} />}
        >
          <AudioCoreContent
            mode={mode}
            scrollProgress={scrollProgress}
            reducedMotion={reducedMotion}
          />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Audio Core..." /> }
);

export const LazyBranchConstellationScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { BranchConstellation3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./Extra3DScenes"),
    ]);
    return function DynamicBranches({
      activeBranchId,
      onSelectBranch,
      liteMode,
      reducedMotion,
      fallback,
    }: {
      activeBranchId: string;
      onSelectBranch: (id: string) => void;
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.2, 8.6]} fallback={fallback}>
          <BranchConstellation3DContent
            activeBranchId={activeBranchId}
            onSelectBranch={onSelectBranch}
            reducedMotion={reducedMotion}
          />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Branch Graph..." /> }
);

export const LazyMixtureWavesScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { MixtureWaves3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./Extra3DScenes"),
    ]);
    return function DynamicMixture({
      liteMode,
      reducedMotion,
      fallback,
    }: {
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.9, 6.8]} fallback={fallback}>
          <MixtureWaves3DContent reducedMotion={reducedMotion} />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Waveform Mixture..." /> }
);

export const LazyArchitectureFlowScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { ArchitectureFlow3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./Extra3DScenes"),
    ]);
    return function DynamicArch({
      selectedNodeId,
      onSelectNode,
      liteMode,
      reducedMotion,
      fallback,
    }: {
      selectedNodeId: string;
      onSelectNode: (id: string) => void;
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.4, 9.4]} fallback={fallback}>
          <ArchitectureFlow3DContent
            selectedNodeId={selectedNodeId}
            onSelectNode={onSelectNode}
            reducedMotion={reducedMotion}
          />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D System Architecture..." /> }
);

export const LazySpeakerEmbeddingScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { SpeakerEmbeddingContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./SpeakerEmbeddingScene"),
    ]);
    return function DynamicEmbedding({
      regime,
      liteMode,
      reducedMotion,
      fallback,
    }: {
      regime: "tight" | "tuned" | "loose";
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.4, 5.4]} fallback={fallback}>
          <SpeakerEmbeddingContent regime={regime} reducedMotion={reducedMotion} />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Embedding Space..." /> }
);

export const LazySpeakerTimelineScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { SpeakerTimeline3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./SpeakerEmbeddingScene"),
    ]);
    return function DynamicTimeline({
      selectedSegmentId,
      onSelectSegment,
      liteMode,
      fallback,
    }: {
      selectedSegmentId: string;
      onSelectSegment: (seg: TimelineSegment3D) => void;
      liteMode: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.2, 8.2]} fallback={fallback}>
          <SpeakerTimeline3DContent
            selectedSegmentId={selectedSegmentId}
            onSelectSegment={onSelectSegment}
          />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Timeline..." /> }
);

export const LazySixStagePipelineScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { SixStagePipeline3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./PipelineAndGraphScenes"),
    ]);
    return function DynamicPipeline({
      activeStage,
      onSelectStage,
      liteMode,
      reducedMotion,
      fallback,
    }: {
      activeStage: number;
      onSelectStage: (stage: number) => void;
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.3, 8.2]} fallback={fallback}>
          <SixStagePipeline3DContent
            activeStage={activeStage}
            onSelectStage={onSelectStage}
            reducedMotion={reducedMotion}
          />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D AI Pipeline..." /> }
);

export const LazyKnowledgeGraphScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { KnowledgeGraph3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./PipelineAndGraphScenes"),
    ]);
    return function DynamicKnowledgeGraph({
      selectedNodeId,
      onSelectNode,
      liteMode,
      reducedMotion,
      fallback,
    }: {
      selectedNodeId: string;
      onSelectNode: (node: GraphNode3D) => void;
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.2, 8.6]} fallback={fallback}>
          <KnowledgeGraph3DContent
            selectedNodeId={selectedNodeId}
            onSelectNode={onSelectNode}
            reducedMotion={reducedMotion}
          />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Knowledge Graph..." /> }
);

export const LazyInterfaceStackScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { InterfaceStack3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./Extra3DScenes"),
    ]);
    return function DynamicInterfaces({
      activeTab,
      onSelectTab,
      liteMode,
      reducedMotion,
      fallback,
    }: {
      activeTab: string;
      onSelectTab: (id: string) => void;
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0.4, 0.4, 8.2]} fallback={fallback}>
          <InterfaceStack3DContent
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            reducedMotion={reducedMotion}
          />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Interface Stack..." /> }
);

export const LazyExperiments3DScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { Experiments3DBarsContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./PipelineAndGraphScenes"),
    ]);
    return function DynamicExperiments({
      liteMode,
      reducedMotion,
      fallback,
    }: {
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.8, 9.4]} fallback={fallback}>
          <Experiments3DBarsContent reducedMotion={reducedMotion} />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Benchmarks..." /> }
);

export const LazyVerificationRingScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { VerificationRing3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./Extra3DScenes"),
    ]);
    return function DynamicVerification({
      liteMode,
      reducedMotion,
      fallback,
    }: {
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0.2, 7.8]} fallback={fallback}>
          <VerificationRing3DContent reducedMotion={reducedMotion} />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Verification Telemetry..." /> }
);

export const LazyRoadmapHelixScene = dynamic(
  async () => {
    const [{ SceneCanvas }, { RoadmapHelix3DContent }] = await Promise.all([
      import("./SceneCanvas"),
      import("./Extra3DScenes"),
    ]);
    return function DynamicRoadmap({
      liteMode,
      reducedMotion,
      fallback,
    }: {
      liteMode: boolean;
      reducedMotion: boolean;
      fallback: React.ReactNode;
    }) {
      return (
        <SceneCanvas liteMode={liteMode} alwaysActive cameraPosition={[0, 0, 6.6]} fallback={fallback}>
          <RoadmapHelix3DContent reducedMotion={reducedMotion} />
        </SceneCanvas>
      );
    };
  },
  { ssr: false, loading: () => <LoadingBox label="Loading 3D Roadmap Helix..." /> }
);
