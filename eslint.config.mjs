import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import vitest from 'eslint-plugin-vitest'

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    ...vitest.configs.recommended,
    files: ['tests/**/*.{js,jsx,ts,tsx}'],
  },
  {
    files: ['tests/**/*.{js,jsx,ts,tsx}'],
    rules: {
      'vitest/no-mocks-import': 'error',
      'vitest/no-restricted-vi-methods': [
        'error',
        {
          doMock: 'Tests must use the real server and database without mocks.',
          fn: 'Tests must use the real server and database without mocks.',
          hoisted: 'Tests must use the real server and database without mocks.',
          importActual:
            'Tests must use the real server and database without mocks.',
          importMock:
            'Tests must use the real server and database without mocks.',
          mock: 'Tests must use the real server and database without mocks.',
          mocked: 'Tests must use the real server and database without mocks.',
          spyOn: 'Tests must use the real server and database without mocks.',
          stubEnv: 'Tests must use the real server and database without mocks.',
          stubGlobal:
            'Tests must use the real server and database without mocks.',
          unmock: 'Tests must use the real server and database without mocks.',
          unstubAllEnvs:
            'Tests must use the real server and database without mocks.',
          unstubAllGlobals:
            'Tests must use the real server and database without mocks.',
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])

export default eslintConfig
