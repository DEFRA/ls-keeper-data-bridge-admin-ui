import neostandard, { resolveIgnoresFromGitignore } from 'neostandard'
import importX from 'eslint-plugin-import-x'

export default [
  ...neostandard({
    env: ['node', 'vitest'],
    ignores: [...resolveIgnoresFromGitignore()],
    noJsx: true,
    noStyle: true
  }),
  // Restores the import-x rules that neostandard 0.13 stopped bundling
  {
    plugins: {
      'import-x': importX
    },
    rules: {
      'import-x/export': 'error',
      'import-x/first': 'error',
      'import-x/no-absolute-path': [
        'error',
        { esmodule: true, commonjs: true, amd: false }
      ],
      'import-x/no-duplicates': 'error',
      'import-x/no-named-default': 'error',
      'import-x/no-webpack-loader-syntax': 'error'
    }
  }
]
