import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#fff8f5',
        'surface-dim': '#e1d8d4',
        'surface-bright': '#fff8f5',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#fbf2ed',
        'surface-container': '#f5ece7',
        'surface-container-high': '#efe6e2',
        'surface-container-highest': '#e9e1dc',
        'on-surface': '#1e1b18',
        'on-surface-variant': '#554336',
        'inverse-surface': '#34302c',
        'inverse-on-surface': '#f8efea',
        outline: '#887364',
        'outline-variant': '#dbc2b0',
        'surface-tint': '#733b00',
        primary: '#733b00',
        'on-primary': '#ffffff',
        'primary-container': '#e67300',
        'on-primary-container': '#4d2600',
        secondary: '#b22b1d',
        'on-secondary': '#ffffff',
        'secondary-container': '#fe624e',
        'on-secondary-container': '#650000',
        tertiary: '#60603e',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#b5b48b',
        'on-tertiary-container': '#464626',
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        'primary-fixed': '#ffdcc2',
        'primary-fixed-dim': '#ffb77a',
        'on-primary-fixed': '#2e1500',
        'secondary-fixed': '#ffdad4',
        'secondary-fixed-dim': '#ffb4a8',
        'on-secondary-fixed': '#410000',
        'on-secondary-fixed-variant': '#8f0f07',
        'tertiary-fixed': '#e6e5b9',
        'tertiary-fixed-dim': '#cac99f',
        'on-tertiary-fixed': '#1d1d03',
        'on-tertiary-fixed-variant': '#484828'
      },
      borderRadius: {
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px'
      },
      spacing: {
        'container-max': '1200px',
        'section-padding': '80px',
        unit: '4px',
        'stack-lg': '32px',
        'stack-md': '16px',
        'margin-mobile': '16px',
        gutter: '24px',
        'stack-sm': '8px'
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Plus Jakarta Sans', 'sans-serif']
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '40px', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '36px', fontWeight: '600' }],
        'title-md': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'price-display': ['22px', { lineHeight: '24px', fontWeight: '700' }],
        'label-sm': ['14px', { lineHeight: '20px', letterSpacing: '0.05em', fontWeight: '600' }]
      },
      animation: {
        'fade-slide-up': 'fadeSlideUp 0.8s ease-out forwards'
      },
      keyframes: {
        fadeSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: [forms]
};
