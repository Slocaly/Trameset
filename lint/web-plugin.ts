interface AstNode {
  readonly type: string
  readonly alternate?: AstNode | null
  readonly consequent?: AstNode
  readonly expression?: AstNode
  readonly id?: AstNode
  readonly init?: AstNode | null
  readonly left?: AstNode
  readonly name?: string
  readonly parent?: AstNode
  readonly right?: AstNode
}

interface RuleContext {
  readonly report: (problem: { message: string; node: AstNode }) => void
}

const JSX_PARENTS = new Set(['JSXElement', 'JSXFragment'])

type Listeners = Record<string, (node: AstNode) => void>

function holdsJsx(node: AstNode | null | undefined): boolean {
  if (!node) {
    return false
  }

  return (
    JSX_PARENTS.has(node.type) ||
    [node.expression, node.consequent, node.alternate, node.left, node.right].some((branch) =>
      holdsJsx(branch),
    )
  )
}

const noJsxVariable = {
  create(context: RuleContext): Listeners {
    const jsxVariables = new Set<string>()

    return {
      JSXExpressionContainer({ expression, parent }: AstNode): void {
        if (
          expression?.name !== undefined &&
          jsxVariables.has(expression.name) &&
          JSX_PARENTS.has(parent?.type ?? '')
        ) {
          context.report({
            message: 'Write this JSX where it is rendered, or move it to a component file.',
            node: expression,
          })
        }
      },
      VariableDeclarator({ id, init }: AstNode): void {
        if (id?.name !== undefined && holdsJsx(init)) {
          jsxVariables.add(id.name)
        }
      },
    }
  },
}

const webPlugin = { meta: { name: 'web' }, rules: { 'no-jsx-variable': noJsxVariable } }

export default webPlugin
