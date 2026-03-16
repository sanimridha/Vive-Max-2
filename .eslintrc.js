module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    jest: true,
    es6: true,
  },
  extends: ['plugin:prettier/recommended', 'plugin:react/recommended', 'eslint:recommended'],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 2020,
    sourceType: 'module',
  },
  plugins: ['prettier', 'react'],
  ignorePatterns: ['app/**/*.test.js', 'app/assets/**/*.js', 'Analytics.js'],
  rules: {
    'react/jsx-closing-bracket-location': [1, 'line-aligned'],
    'react/prop-types': 'off',
    'no-unused-vars': 'off',
  },
  settings: {
    react: {
      pragma: 'React',
      version: '17.0.2',
    },
  },
}
