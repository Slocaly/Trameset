import type { MindmapLabel } from '#src/routes/-components/Mindmap/mindmap.ts'

interface InterviewNodeData extends MindmapLabel {
  readonly isUnfolded?: boolean | undefined
  readonly onToggle: () => void
  readonly rating?: string | undefined
}

export type { InterviewNodeData }
