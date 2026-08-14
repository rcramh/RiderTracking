/**
 * Runtime configuration, read once at module load.
 *
 * Reading `import.meta.env` in exactly one place keeps the rest of the codebase free
 * of environment branching and makes configuration trivially stubbable in tests. Note
 * that anything exposed through `VITE_*` is inlined into the client bundle and is
 * therefore *public* — see the README's security note about the Gemini key.
 */

const DEFAULT_GEMINI_MODEL = 'gemini-2.0-flash'

function readString(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim()
  return trimmed ? trimmed : fallback
}

export interface AppEnv {
  /** Undefined when no key is configured; the AI query panel degrades gracefully. */
  readonly geminiApiKey: string | undefined
  readonly geminiModel: string
  readonly isDev: boolean
  readonly isProd: boolean
}

export const env: AppEnv = {
  geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY?.trim() || undefined,
  geminiModel: readString(import.meta.env.VITE_GEMINI_MODEL, DEFAULT_GEMINI_MODEL),
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
}

/** True when the AI query feature has everything it needs to run. */
export const isGeminiConfigured = (): boolean => env.geminiApiKey !== undefined
