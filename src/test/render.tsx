import { render as rtlRender, type RenderOptions, type RenderResult } from '@testing-library/react'
import type { ReactElement, ReactNode } from 'react'

import { Provider } from '@/components/ui/provider'

function Wrapper({ children }: { children: ReactNode }) {
  return <Provider>{children}</Provider>
}

/**
 * `@testing-library/react`'s `render`, pre-wrapped in the app's providers so tests
 * exercise the same theme and color-mode context the browser does.
 */
export function render(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>): RenderResult {
  return rtlRender(ui, { wrapper: Wrapper, ...options })
}

export * from '@testing-library/react'
export { default as userEvent } from '@testing-library/user-event'
