import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

/**
 * FleetPulse design system.
 *
 * Rider status is the single most repeated visual signal in this app — it appears on
 * map markers, sidebar badges, and AI query results. Defining it once as semantic
 * tokens keeps those three surfaces in sync and gives light/dark variants for free.
 */
const config = defineConfig({
  globalCss: {
    'html, body, #root': {
      height: '100%',
    },
    body: {
      bg: 'bg.canvas',
      color: 'fg.default',
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: 'Inter, system-ui, -apple-system, sans-serif' },
        body: { value: 'Inter, system-ui, -apple-system, sans-serif' },
        mono: { value: 'ui-monospace, SFMono-Regular, Menlo, monospace' },
      },
      colors: {
        brand: {
          50: { value: '#e6f2ff' },
          100: { value: '#bad8ff' },
          200: { value: '#8dbeff' },
          300: { value: '#5fa3ff' },
          400: { value: '#3289ff' },
          500: { value: '#186fe6' },
          600: { value: '#0d56b4' },
          700: { value: '#063d82' },
          800: { value: '#022551' },
          900: { value: '#000d21' },
        },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          canvas: { value: { base: '{colors.gray.50}', _dark: '{colors.gray.950}' } },
          panel: { value: { base: 'white', _dark: '{colors.gray.900}' } },
        },
        fg: {
          default: { value: { base: '{colors.gray.900}', _dark: '{colors.gray.50}' } },
          muted: { value: { base: '{colors.gray.600}', _dark: '{colors.gray.400}' } },
        },
        // Status palette — consumed by markers, badges, and legends alike.
        status: {
          active: { value: { base: '{colors.green.500}', _dark: '{colors.green.400}' } },
          idle: { value: { base: '{colors.orange.500}', _dark: '{colors.orange.400}' } },
          delivered: { value: { base: '{colors.blue.500}', _dark: '{colors.blue.400}' } },
        },
      },
    },
  },
})

export const system = createSystem(defaultConfig, config)
