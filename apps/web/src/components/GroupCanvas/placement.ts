import type { QuestionPosition, QuestionSide } from '#src/db/question.collection.ts'

const nodeWidth = 224
const nodeHeight = 104
const horizontalStep = 288
const verticalStep = 168
const sidewaysStep = 128
const overlapMargin = 16
const maximumShifts = 50

const rootPosition: QuestionPosition = { x: 0, y: 0 }

const opposites: Record<QuestionSide, QuestionSide> = {
  bottom: 'top',
  left: 'right',
  right: 'left',
  top: 'bottom',
}

function overlaps(first: QuestionPosition, second: QuestionPosition): boolean {
  return (
    Math.abs(first.x - second.x) < nodeWidth + overlapMargin &&
    Math.abs(first.y - second.y) < nodeHeight + overlapMargin
  )
}

function nextQuestionPosition(
  origin: QuestionPosition,
  side: QuestionSide,
  taken: readonly QuestionPosition[],
): QuestionPosition {
  const base = {
    bottom: { x: origin.x, y: origin.y + verticalStep },
    left: { x: origin.x - horizontalStep, y: origin.y },
    right: { x: origin.x + horizontalStep, y: origin.y },
    top: { x: origin.x, y: origin.y - verticalStep },
  }[side]
  const isVertical = side === 'top' || side === 'bottom'

  const candidates = Array.from(Array.from({ length: maximumShifts }).keys(), (shift) =>
    isVertical
      ? { x: base.x + shift * horizontalStep, y: base.y }
      : { x: base.x, y: base.y + shift * sidewaysStep },
  )

  return candidates.find((candidate) => !taken.some((other) => overlaps(candidate, other))) ?? base
}

function sideToward(origin: QuestionPosition, target: QuestionPosition): QuestionSide {
  const deltaX = target.x - origin.x
  const deltaY = target.y - origin.y

  if (Math.abs(deltaX) >= Math.abs(deltaY)) {
    return deltaX >= 0 ? 'right' : 'left'
  }

  return deltaY >= 0 ? 'bottom' : 'top'
}

export { nextQuestionPosition, nodeHeight, nodeWidth, opposites, rootPosition, sideToward }
