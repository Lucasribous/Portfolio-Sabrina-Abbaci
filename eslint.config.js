import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import unusedImports from "eslint-plugin-unused-imports";
import react from 'eslint-plugin-react'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },

    plugins: {
        "unused-imports": unusedImports,
        "react": react,
    },
    // 2. Règle personnalisée pour ignorer les variables non utilisées qui commencent par une majuscule ou un underscore
    rules: {
      // On désactive la règle native pour éviter les conflits avec le plugin
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],

      // On active les règles du plugin pour supprimer les imports inutilisés et avertir sur les variables inutilisées
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_[A-Z]',
          args: 'after-used',
          argsIgnorePattern: '^_[A-Z]',
        },
      ],
      'react/jsx-uses-vars': 'error'
    },
  },
])