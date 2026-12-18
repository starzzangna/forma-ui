import type { Preview } from '@storybook/react-vite'
import '../src/shared.css'
const preview: Preview = {
  parameters: { layout: 'fullscreen', a11y: { test: 'error' } },
  globalTypes: {
    brand: {
      description: '브랜드',
      toolbar: { icon: 'paintbrush', items: ['stayflow', 'canvas'], dynamicTitle: true },
    },
    mode: {
      description: '테마',
      toolbar: { icon: 'mirror', items: ['light', 'dark', 'contrast'], dynamicTitle: true },
    },
  },
  initialGlobals: { brand: 'stayflow', mode: 'light' },
  decorators: [
    (Story, { globals, title, viewMode }) => (
      <div
        className="fu-demo fu-story"
        lang="ko"
        data-forma-brand={globals.brand}
        data-forma-mode={globals.mode}
      >
        {viewMode === 'docs' ? (
          <Story />
        ) : (
          <main>
            <h1>{title.split('/').at(-1)}</h1>
            <Story />
          </main>
        )}
      </div>
    ),
  ],
}
export default preview
