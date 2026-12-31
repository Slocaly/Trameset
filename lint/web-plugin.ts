interface AstNode {
  readonly type: string
  readonly alternate?: AstNode | null
  readonly argument?: AstNode | null
  readonly arguments?: readonly AstNode[]
  readonly body?: AstNode
  readonly callee?: AstNode
  readonly consequent?: AstNode
  readonly expression?: AstNode
  readonly id?: AstNode
  readonly init?: AstNode | null
  readonly left?: AstNode
  readonly name?: string
  readonly params?: readonly AstNode[]
  readonly parent?: AstNode
  readonly property?: AstNode
  readonly right?: AstNode
  readonly value?: unknown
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

const FUNCTIONS = new Set(['ArrowFunctionExpression', 'FunctionDeclaration', 'FunctionExpression'])

const LOWERCASE_FIRST = /^[a-z]/u

function enclosingFunction(node: AstNode | undefined): AstNode | undefined {
  if (!node || FUNCTIONS.has(node.type)) {
    return node
  }

  return enclosingFunction(node.parent)
}

const pascalCaseComponent = {
  create(context: RuleContext): Listeners {
    const check = (component: AstNode | undefined, returned: AstNode | null | undefined): void => {
      const name = component?.id?.name ?? component?.parent?.id?.name

      if (component && LOWERCASE_FIRST.test(name ?? '') && holdsJsx(returned)) {
        context.report({
          message: 'A function that returns JSX is a component: name it in PascalCase.',
          node: component,
        })
      }
    }

    return {
      ArrowFunctionExpression(node: AstNode): void {
        check(node, node.body)
      },
      ReturnStatement(node: AstNode): void {
        check(enclosingFunction(node.parent), node.argument)
      },
    }
  },
}

const KEY_EVENTS = new Set<unknown>(['keydown', 'keypress', 'keyup'])

const noKeyListener = {
  create(context: RuleContext): Listeners {
    return {
      CallExpression(node: AstNode): void {
        const method = node.callee?.property?.name ?? node.callee?.name

        if (method === 'addEventListener' && KEY_EVENTS.has(node.arguments?.[0]?.value)) {
          context.report({ message: 'Listen for keys with @tanstack/react-hotkeys.', node })
        }
      },
    }
  },
}

const noPropsDestructureInBody = {
  create(context: RuleContext): Listeners {
    const destructured = new Map<AstNode, AstNode>()
    const usedWhole = new Set<AstNode>()

    return {
      Identifier(node: AstNode): void {
        const owner = enclosingFunction(node.parent)
        const isDestructured = node.parent?.type === 'VariableDeclarator'

        if (node.name === 'props' && owner && node.parent !== owner && !isDestructured) {
          usedWhole.add(owner)
        }
      },
      'Program:exit'(): void {
        for (const [owner, node] of destructured) {
          if (!usedWhole.has(owner)) {
            context.report({ message: 'Destructure the props in the parameters.', node })
          }
        }
      },
      VariableDeclarator(node: AstNode): void {
        const owner = enclosingFunction(node.parent)

        if (owner && node.id?.type === 'ObjectPattern' && node.init?.name === 'props') {
          destructured.set(owner, node)
        }
      },
    }
  },
}

const webPlugin = {
  meta: { name: 'web' },
  rules: {
    'no-jsx-variable': noJsxVariable,
    'no-key-listener': noKeyListener,
    'no-props-destructure-in-body': noPropsDestructureInBody,
    'pascal-case-component': pascalCaseComponent,
  },
}

export default webPlugin
