import type { JSX } from 'react'
import { Link } from '@tanstack/react-router'

function nodeLink(interviewId: string, nodeId?: string): JSX.Element {
  return (
    <Link
      activeOptions={{ exact: true }}
      params={{ interviewId }}
      search={{ node: nodeId, view: 'list' }}
      to="/interviews/$interviewId"
    />
  )
}

export { nodeLink }
