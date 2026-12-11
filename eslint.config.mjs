import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-config-prettier/flat'
import vitest from '@vitest/eslint-plugin'

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ['tests/**/*.{js,jsx,ts,tsx}'],
    plugins: { vitest },
    rules: { ...vitest.configs.recommended.rules },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])

export default eslintConfig
