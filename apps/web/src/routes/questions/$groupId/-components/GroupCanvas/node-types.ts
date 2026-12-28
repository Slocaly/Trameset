import { GroupNode } from './GroupNode.tsx'
import { QuestionNode } from './QuestionNode.tsx'
import { RootNode } from '#src/routes/-components/Mindmap/RootNode.tsx'

const nodeTypes = { question: QuestionNode, root: RootNode, section: GroupNode }

export { nodeTypes }
