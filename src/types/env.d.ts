/// <reference types="vite/client" />

/**
 * Typed contract for `import.meta.env`.
 *
 * Every variable is declared `string | undefined` on purpose: Vite only inlines
 * `VITE_`-prefixed variables that actually exist at build time, so anything missing
 * from `.env` is genuinely absent at runtime. `src/config/env.ts` is responsible for
 * turning these raw strings into validated, correctly-typed values.
 */
interface ImportMetaEnv {
  /** Google AI Studio API key used by the natural-language query feature. */
  readonly VITE_GEMINI_API_KEY?: string
  /** Gemini model id, e.g. `gemini-2.0-flash`. Falls back to a default when unset. */
  readonly VITE_GEMINI_MODEL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
