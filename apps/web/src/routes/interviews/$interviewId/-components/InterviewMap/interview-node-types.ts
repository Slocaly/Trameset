import { ReviewableNode } from './ReviewableNode.tsx'
import { RootNode } from '#src/routes/-components/Mindmap/RootNode.tsx'
import { SectionNode } from './SectionNode.tsx'

const interviewNodeTypes = { question: ReviewableNode, root: RootNode, section: SectionNode }

export { interviewNodeTypes }
