import { ChakraProvider } from '@chakra-ui/react'
import { ThemeProvider, type ThemeProviderProps } from 'next-themes'

import { system } from '@/theme'

/**
 * Single styling entry point: Chakra's style system plus `next-themes` for
 * color-mode persistence. Mounted once in `main.tsx`, and reused by tests so
 * rendered components resolve the same tokens they do in the browser.
 */
export function Provider(props: ThemeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange {...props} />
    </ChakraProvider>
  )
}
