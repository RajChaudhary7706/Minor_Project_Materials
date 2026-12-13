export interface TimelineSegment3D {
  id: string;
  speaker: "SPEAKER_00" | "SPEAKER_01" | "SPEAKER_02";
  startRatio: number;
  endRatio: number;
  overlap: boolean;
  provenance: string;
}

export const TIMELINE_SEGMENTS_3D: TimelineSegment3D[] = [
  {
    id: "segment_01",
    speaker: "SPEAKER_00",
    startRatio: 0.04,
    endRatio: 0.22,
    overlap: false,
    provenance: "learned_segmentation + acoustic_clustering",
  },
  {
    id: "segment_02",
    speaker: "SPEAKER_01",
    startRatio: 0.19,
    endRatio: 0.44,
    overlap: true,
    provenance: "overlap_interval (both speaker labels retained)",
  },
  {
    id: "segment_03",
    speaker: "SPEAKER_00",
    startRatio: 0.46,
    endRatio: 0.65,
    overlap: false,
    provenance: "learned_segmentation + acoustic_clustering",
  },
  {
    id: "segment_04",
    speaker: "SPEAKER_02",
    startRatio: 0.61,
    endRatio: 0.82,
    overlap: true,
    provenance: "overlap_interval (both speaker labels retained)",
  },
  {
    id: "segment_05",
    speaker: "SPEAKER_01",
    startRatio: 0.84,
    endRatio: 0.97,
    overlap: false,
    provenance: "learned_segmentation + acoustic_clustering",
  },
];

export interface GraphNode3D {
  id: string;
  label: string;
  type: string;
  pos: [number, number, number];
  color: string;
  provenance: string;
}

export const KNOWLEDGE_NODES_3D: GraphNode3D[] = [
  {
    id: "ws",
    label: "Workspace",
    type: "Isolation Boundary",
    pos: [-3.1, 1.5, 0],
    color: "#477BFF",
    provenance: "Personal or team isolation boundary for access & retrieval",
  },
  {
    id: "proj",
    label: "Project",
    type: "Scope Container",
    pos: [-1.1, 1.75, 0.4],
    color: "#00E5FF",
    provenance: "Groups sessions, knowledge units & rolling Project Summary",
  },
  {
    id: "sess",
    label: "Session",
    type: "Conversation",
    pos: [-1.4, 0.0, 0.6],
    color: "#00E5FF",
    provenance: "session_id + audio recording / transcript + Session Summary",
  },
  {
    id: "spk",
    label: "Speaker",
    type: "Identity Record",
    pos: [-3.0, -1.4, 0.2],
    color: "#8B5CF6",
    provenance: "Anonymous acoustic label or verified registered profile",
  },
  {
    id: "utt",
    label: "Utterance",
    type: "Source Evidence",
    pos: [0.1, -1.25, 0.7],
    color: "#477BFF",
    provenance: "utterance_id + start_time / end_time + verbatim spoken text",
  },
  {
    id: "fact",
    label: "Fact (Active)",
    type: "Content Unit",
    pos: [1.5, 1.5, 0.2],
    color: "#10B981",
    provenance: "NOVEL / REINFORCE edge · status = active (weight 1.0)",
  },
  {
    id: "dec_old",
    label: "Decision (Superseded)",
    type: "Content Unit",
    pos: [2.7, -1.5, -0.3],
    color: "#F59E0B",
    provenance: "status = superseded (weight 0.35) via SUPERSEDE edge",
  },
  {
    id: "dec_new",
    label: "Decision (Active)",
    type: "Content Unit",
    pos: [2.8, 0.35, 0.6],
    color: "#8B5CF6",
    provenance: "change_log audit entry + verbatim utterance citation",
  },
];
