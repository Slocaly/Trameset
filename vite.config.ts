import { defineConfig } from 'vite-plus'

export default defineConfig({
  fmt: { ignorePatterns: ['**/*.md', '**/routeTree.gen.ts'], semi: false, singleQuote: true },
  lint: {
    categories: {
      correctness: 'error',
      nursery: 'error',
      pedantic: 'error',
      perf: 'error',
      restriction: 'error',
      style: 'error',
      suspicious: 'error',
    },
    env: { browser: true },
    ignorePatterns: ['**/routeTree.gen.ts'],
    jsPlugins: [
      { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' },
      { name: 'web', specifier: './lint/web-plugin.ts' },
    ],
    options: { denyWarnings: true, typeAware: true, typeCheck: true },
    overrides: [
      { files: ['apps/web/src/routes/**'], rules: { 'react/only-export-components': 'off' } },
      {
        files: ['apps/web/**'],
        rules: {
          'web/no-jsx-variable': 'error',
          'web/no-key-listener': 'error',
          'web/no-props-destructure-in-body': 'error',
          'web/pascal-case-component': 'error',
        },
      },
      { files: ['lint/**'], rules: { 'import/no-default-export': 'off' } },
      {
        env: { node: true },
        files: ['.claude/scripts/**', '.claude/hooks/**', '.github/scripts/**'],
        rules: {
          'eslint/no-console': 'off',
          'import/no-nodejs-modules': 'off',
          'node/no-process-env': 'off',
          'node/no-sync': 'off',
          'node/no-top-level-await': 'off',
        },
      },
      {
        env: { node: true },
        files: ['apps/web/offline-plugin.ts'],
        rules: { 'import/no-nodejs-modules': 'off' },
      },
      {
        env: { node: true },
        files: ['apps/web/vite.config.ts'],
        rules: { 'node/no-process-env': 'off' },
      },
      {
        files: ['apps/web/**'],
        rules: {
          'eslint/no-restricted-globals': [
            'error',
            {
              message: 'Adapt to the screen size with Tailwind breakpoints, not JavaScript.',
              name: 'matchMedia',
            },
          ],
          'eslint/no-restricted-imports': [
            'error',
            {
              paths: [
                {
                  importNames: ['fireEvent'],
                  message: 'Use userEvent from @testing-library/user-event.',
                  name: '@testing-library/react',
                },
                {
                  importNames: ['fireEvent'],
                  message: 'Use userEvent from @testing-library/user-event.',
                  name: '@testing-library/dom',
                },
                {
                  importNames: ['memo', 'useCallback', 'useMemo'],
                  message: 'React Compiler memoizes apps/web: write plain functions and values.',
                  name: 'react',
                },
              ],
            },
          ],
          'eslint/no-restricted-properties': [
            'error',
            {
              message: 'Use useFormState: React Compiler breaks the formState proxy.',
              property: 'formState',
            },
            {
              message: 'Use useWatch: form.watch does not work with React Compiler.',
              property: 'watch',
            },
          ],
          'react-perf/jsx-no-jsx-as-prop': 'off',
          'react-perf/jsx-no-new-array-as-prop': 'off',
          'react-perf/jsx-no-new-function-as-prop': 'off',
          'react-perf/jsx-no-new-object-as-prop': 'off',
        },
      },
      {
        files: [
          'apps/web/src/routes/-components/Form/Form.tsx',
          'apps/web/src/routes/interviews/*/-components/FinishDialog.tsx',
          'apps/web/src/routes/interviews/*/-components/InterviewView.tsx',
          'apps/web/src/routes/interviews/*/-components/ListView/use-deck-tree.ts',
          'apps/web/src/routes/interviews/*/-components/ListView/use-question-shortcuts.ts',
          'apps/web/src/routes/interviews/*/-components/InterviewMap/RecenterButton.tsx',
        ],
        rules: { 'eslint/no-void': 'off' },
      },
      {
        files: [
          'apps/web/src/routes/-components/Form/Form.tsx',
          'apps/web/src/routes/-components/FormField/FormField.tsx',
        ],
        rules: { 'react/jsx-props-no-spreading': 'off', 'react/no-clone-element': 'off' },
      },
      {
        files: ['apps/web/src/theme/theme.ts'],
        rules: { 'eslint/no-restricted-globals': 'off' },
      },
      {
        files: ['apps/web/src/routes/-components/AppDevtools/ViteDevtools.tsx'],
        rules: { 'react/iframe-missing-sandbox': 'off' },
      },
      { files: ['apps/web/src/env.d.ts'], rules: { 'import/unambiguous': 'off' } },
      { files: ['**/*.config.ts'], rules: { 'import/no-default-export': 'off' } },
      {
        env: { vitest: true },
        files: ['**/test-setup.ts'],
        rules: { 'vitest/require-top-level-describe': 'off' },
      },
      {
        files: ['packages/canut/.storybook/*', 'packages/canut/src/**/*.stories.tsx'],
        rules: {
          'import/exports-last': 'off',
          'import/group-exports': 'off',
          'import/no-default-export': 'off',
        },
      },
      {
        files: ['packages/canut/src/**'],
        rules: { 'react/forbid-component-props': 'off', 'react/jsx-props-no-spreading': 'off' },
      },
      {
        files: ['packages/canut/src/components/Progress/Progress.tsx'],
        rules: { 'unicorn/no-null': 'off' },
      },
      {
        files: ['packages/canut/src/no-overrides.test.ts'],
        rules: { 'import/max-dependencies': 'off', 'import/no-namespace': 'off' },
      },
      {
        env: { vitest: true },
        files: ['**/*.test.ts', '**/*.test.tsx'],
        rules: { 'vitest/require-hook': 'error', 'vitest/require-top-level-describe': 'error' },
      },
    ],
    plugins: [
      'eslint',
      'typescript',
      'unicorn',
      'oxc',
      'react',
      'react-perf',
      'jsx-a11y',
      'import',
      'promise',
      'vitest',
      'node',
    ],
    rules: {
      'eslint/func-style': ['error', 'declaration', { allowArrowFunctions: true }],
      'eslint/id-length': ['error', { exceptions: ['t', 'x', 'y'] }],
      'eslint/no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'eslint/no-magic-numbers': ['error', { ignore: [0] }],
      'eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              importNames: ['fireEvent'],
              message: 'Use userEvent from @testing-library/user-event.',
              name: '@testing-library/react',
            },
            {
              importNames: ['fireEvent'],
              message: 'Use userEvent from @testing-library/user-event.',
              name: '@testing-library/dom',
            },
          ],
        },
      ],
      'eslint/no-ternary': 'off',
      'eslint/no-undefined': 'off',
      'eslint/one-var': 'off',
      'import/no-named-export': 'off',
      'import/no-unassigned-import': ['error', { allow: ['**/*.css', 'vite-plus/client'] }],
      'import/prefer-default-export': 'off',
      'oxc/no-async-await': 'off',
      'oxc/no-barrel-file': ['error', { threshold: 0 }],
      'oxc/no-optional-chaining': 'off',
      'oxc/no-rest-spread-properties': 'off',
      'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
      'react/jsx-no-literals': 'off',
      'react/react-in-jsx-scope': 'off',
      'typescript/prefer-readonly-parameter-types': 'off',
      'unicorn/filename-case': ['error', { cases: { kebabCase: true, pascalCase: true } }],
      'vite-plus/prefer-vite-plus-imports': 'error',
      'vite-plus/vitest-matcher-types': 'error',
      'vitest/no-hooks': 'off',
      'vitest/prefer-called-times': 'off',
      'vitest/prefer-importing-vitest-globals': 'off',
      'vitest/require-hook': 'off',
      'vitest/require-test-timeout': 'off',
      'vitest/require-top-level-describe': 'off',
    },
  },
  staged: { '*': 'vp check --fix' },
})
