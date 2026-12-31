import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

// Layer boundaries, see docs/architecture.md → Project structure.
/** Matches imports of the given `src/` folders, by relative path or the `@/` alias. */
const folders = (...names) => `^(?:@/|(?:\\.\\.?/)+)(?:${names.join('|')})(?:/|$)`

const restrictImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
})

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
    ],
    rules: {
      ...reactHooks.configs.recommended.rules,
      // React Compiler rules added in eslint-plugin-react-hooks v7. Existing code
      // predates them; kept as warnings until those effects are refactored.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['src/domain/**/*.{ts,tsx}'],
    rules: restrictImports(
      {
        regex: folders('components', 'pages', 'hooks', 'context'),
        message: 'src/domain is pure business logic: it must not depend on the UI, hooks or context.',
      },
      {
        regex: folders('api'),
        allowTypeImports: true,
        message: 'src/domain may import only types from src/api (use `import type`).',
      },
      {
        regex: '^(?:react|react-dom|react-router|@tanstack/[^/]+)(?:/|$)',
        message: 'src/domain is pure business logic: no React, routing or data fetching.',
      },
    ),
  },
  {
    files: ['src/api/**/*.{ts,tsx}', 'src/utils/**/*.{ts,tsx}'],
    rules: restrictImports({
      regex: folders('components', 'pages', 'hooks', 'context'),
      message: 'src/api and src/utils are lower layers: they must not depend on the UI, hooks or context.',
    }),
  },
  {
    files: ['src/hooks/**/*.{ts,tsx}'],
    rules: restrictImports({
      regex: folders('components', 'pages'),
      message: 'src/hooks must not depend on components or pages.',
    }),
  },
])
