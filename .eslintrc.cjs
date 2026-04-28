module.exports = {
  root: true,
  env: {
    browser: true,
    es2020: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:lit/recommended',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    sourceType: 'module',
    ecmaVersion: 2020,
  },
  plugins: ['@typescript-eslint', 'lit'],
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnoreAfterRest: true }],
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'lit/no-private-property': 'off',
    'lit-binding-instead-of-property': 'off',
    'lit-element-lang': 'off',
  },
  ignorePatterns: ['dist', 'node_modules', '.turbo'],
};