
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'

export default {
  files: ['**/*.{js,jsx}'],
  ignores: ['dist/**', 'node_modules/**', 'vite.config.js'],
  languageOptions: {
    ecmaVersion: 'latest',
    globals: globals.browser,
    parserOptions: { ecmaFeatures: { jsx: true } }
  },
  plugins: {
    react,
    'react-hooks': reactHooks
  },
  rules: {
    ...react.configs.recommended.rules,
    ...reactHooks.configs.recommended.rules,

    // React 常用关闭
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',

    // 代码风格
    // 单引号
    'quotes': ['error', 'single'],
    // 不要分号
    'semi': ['error', 'never'],
    // 缩进 2 空格
    'indent': ['error', 2],
    // 关闭未使用变量报错（只警告）
    'no-unused-vars': 'warn',
    'react/jsx-key': 'error'
  },
  settings: {
    react: { version: 'detect' } // 这里修复了！
  }
}