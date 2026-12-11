import { createRequire } from 'node:module';

// Global npm packages for the current NVM Node installation.
// If you switch Node versions, reinstall these packages and update this path.
const require = createRequire('/Users/dzimmerman/.nvm/versions/node/v22.18.0/lib/node_modules/eslint/package.json');
const stylistic = require('@stylistic/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const vueParser = require('vue-eslint-parser');

const declarations = ['const', 'let', 'var', {
  selector: 'ExportNamedDeclaration[declaration.type="VariableDeclaration"]'
}];
const padding = [
  { blankLine: 'always', prev: declarations, next: '*' },
  { blankLine: 'any', prev: declarations, next: declarations },
  { blankLine: 'always', prev: 'block-like', next: '*' },
  { blankLine: 'always', prev: 'if', next: '*' },
  { blankLine: 'any', prev: 'if', next: 'if' },
  { blankLine: 'always', prev: '*', next: 'return' }
];


export default [
  { ignores: ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/build/**', '**/coverage/**'] },
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts,vue}'],
    plugins: { '@stylistic': stylistic },
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    rules: { '@stylistic/padding-line-between-statements': ['error', ...padding] }
  },
  {
    files: ['**/*.{cjs,cts}'],
    languageOptions: { sourceType: 'commonjs' }
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: { parser: tsParser, ecmaVersion: 'latest', sourceType: 'module' }
    }
  }
];
