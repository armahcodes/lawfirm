'use client';

import { ChakraProvider, createSystem, defaultConfig } from '@chakra-ui/react';

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        brand: {
          darkPurple: { value: '#120026' },
          purple: { value: '#310069' },
          mediumPurple: { value: '#713bb0' },
          lightPurple: { value: '#7e44c0' },
          cream: { value: '#fbf8ff' },
          offWhite: { value: '#e3e3e3' },
          dark: { value: '#180033' },
        },
      },
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>;
}
