import js from '@eslint/js';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['node_modules/', '_site/', 'posts/', 'coverage/'] },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.node },
    },
    rules: {
      eqeqeq: ['error', 'smart'],
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },
  {
    // Client-side script shipped with the generated site, and its DOM tests.
    files: ['src/site/assets/**/*.js', 'test/**/*.dom.test.js'],
    languageOptions: { globals: { ...globals.browser } },
  },
  prettier,
];
