import { useTheme } from 'next-themes'
import { useCallback } from 'react'

export type ColorMode = 'light' | 'dark'

export interface UseColorModeReturn {
  colorMode: ColorMode
  setColorMode: (mode: ColorMode) => void
  toggleColorMode: () => void
}

/**
 * Typed wrapper over `next-themes`.
 *
 * `useTheme().theme` is `string | undefined` (it is undefined until the client
 * hydrates and reads localStorage). Narrowing it here means every consumer gets a
 * concrete `ColorMode` instead of repeating the same undefined check.
 */
export function useColorMode(): UseColorModeReturn {
  const { resolvedTheme, setTheme } = useTheme()
  const colorMode: ColorMode = resolvedTheme === 'dark' ? 'dark' : 'light'

  const toggleColorMode = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }, [resolvedTheme, setTheme])

  const setColorMode = useCallback(
    (mode: ColorMode) => {
      setTheme(mode)
    },
    [setTheme],
  )

  return { colorMode, setColorMode, toggleColorMode }
}
