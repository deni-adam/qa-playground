import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#EDF3FC' },
          100: { value: '#C8D9F2' },
          300: { value: '#8EA8D8' },
          500: { value: '#4668A9' },
          900: { value: '#202C83' },
          950: { value: '#17246F' },
        },
        navy: {
          600: { value: '#536482' },
          900: { value: '#202E4A' },
        },
        pastel: {
          lavender: { value: '#DCD7F5' },
          mint: { value: '#DDEFE9' },
          peach: { value: '#F8E7DA' },
          lavenderDark: { value: '#67569D' },
          mintDark: { value: '#39765E' },
          peachDark: { value: '#A36543' },
          blue: { value: '#D6E4F8' },
        },

        neutral: {
          0: { value: '#FFFFFF' },
          50: { value: '#FAFBFF' },
          200: { value: '#DCE5F2' },
        },
        accent: {
          500: { value: '#287BFA' },
        },
        hero: {
          archBlue: { value: '#DCEBFA' },
          archSky: { value: '#CFE4F8' },
          archLavender: { value: '#E2E5F8' },
        },
      },
      fonts: {
        heading: { value: "'Plus Jakarta Sans', sans-serif" },
        body: { value: "'Inter', sans-serif" },
      },
      fontSizes: {
        xs: { value: '12px' },
        sm: { value: '14px' },
        md: { value: '16px' },
        lg: { value: '18px' },
        xl: { value: '20px' },
        '2xl': { value: '24px' },
        '3xl': { value: '32px' },
        '4xl': { value: '40px' },
        '5xl': { value: '56px' },
      },
      radii: {
        sm: { value: '6px' },
        md: { value: '10px' },
        lg: { value: '16px' },
        xl: { value: '24px' },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          primary: { value: '{colors.brand.900}' },
          secondary: { value: '{colors.brand.500}' },
        },
        text: {
          primary: { value: '{colors.navy.900}' },
          secondary: { value: '{colors.navy.600}' },
          onBrand: { value: '{colors.neutral.0}' },
        },
        background: {
          page: { value: '{colors.neutral.50}' },
          surface: { value: '{colors.neutral.0}' },
          subtle: { value: '{colors.brand.50}' },
        },
        border: {
          default: { value: '{colors.neutral.200}' },
          interactive: { value: '{colors.brand.300}' },
        },
        focus: {
          ring: { value: '{colors.brand.500}' },
        },
        action: {
          primaryHover: { value: '{colors.brand.950}' },
        },
      },
    },
  },
  globalCss: {
    body: {
      bg: 'background.page',
      color: 'text.primary',
      fontFamily: 'body',
    },
  },
})

export const system = createSystem(defaultConfig, config)
