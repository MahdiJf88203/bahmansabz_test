import { createSystem, defaultConfig } from '@chakra-ui/react'

export const system = createSystem(defaultConfig, {
  globalCss: {
    body: {
      background: 'var(--bg-primary)',
      color: 'var(--text-primary)',
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: {
          value:
            '"DM Sans", Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
        },
        body: {
          value:
            'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
        },
        mono: {
          value:
            '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        },
      },
    },
  },
})

export default system


