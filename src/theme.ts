import { createTheme } from '@mantine/core';

export const theme = createTheme({
  primaryColor: 'blue',
  primaryShade: { light: 8, dark: 6 },

  colors: {
    blue: [
      '#eef3ff',
      '#dce6ff',
      '#b4c5ff',
      '#8aabf7',
      '#668def',
      '#3d70e6',
      '#095ae9',
      '#1a4fd6',
      '#0044b8',
      '#003399',
    ],
  },

  fontFamily: 'Inter, system-ui, sans-serif',
  fontFamilyMonospace: 'JetBrains Mono, monospace',
});
