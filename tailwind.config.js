/** Selam design tokens (ui-examples/selam_design_system.md). Colors resolve
 *  through CSS variables so the "High contrast" setting can retune them. */
const tokens = [
  'primary', 'on-primary', 'primary-container', 'on-primary-container',
  'secondary', 'on-secondary', 'secondary-container', 'on-secondary-container',
  'tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container',
  'background', 'on-background', 'surface', 'surface-dim', 'surface-bright',
  'surface-container-lowest', 'surface-container-low', 'surface-container',
  'surface-container-high', 'surface-container-highest', 'on-surface',
  'surface-variant', 'on-surface-variant', 'outline', 'outline-variant',
  'inverse-surface', 'inverse-on-surface', 'inverse-primary',
];
const colors = Object.fromEntries(tokens.map((t) => [t, `rgb(var(--c-${t}) / <alpha-value>)`]));

// Type sizes in rem so the "Text size" preference scales every screen.
const rem = (px) => `${px / 16}rem`;
const type = (size, lh, ls, weight) => [rem(size), { lineHeight: rem(lh), letterSpacing: ls, fontWeight: weight }];

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ...colors,
        'tibeb-gold': '#D9A143',
        'tibeb-clay': '#A06B47',
        'tibeb-sage': '#508072',
      },
      borderRadius: { sm: '6px', DEFAULT: '12px', md: '12px', lg: '16px', xl: '24px', full: '9999px' },
      spacing: { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', '2xl': '32px', '3xl': '48px' },
      fontFamily: {
        sans: ['"Noto Sans Ethiopic"', 'system-ui', 'sans-serif'],
        mono: ['"Noto Sans Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'headline-xl': type(36, 46, '-0.4px', '700'),
        'headline-lg': type(28, 38, '-0.2px', '700'),
        'headline-md': type(22, 32, '-0.1px', '700'),
        'title-lg': type(18, 28, '0px', '600'),
        'title-md': type(16, 24, '0px', '600'),
        'body-lg': type(17, 30, '0px', '400'),
        'body-md': type(15, 26, '0px', '400'),
        'body-sm': type(13, 21, '0.1px', '400'),
        'label-lg': type(14, 20, '0.1px', '600'),
        'label-md': type(12, 18, '0.2px', '600'),
        'label-sm': type(11, 16, '0.3px', '600'),
        'mono-sm': type(12, 18, '0px', '500'),
      },
      transitionDuration: { 'state-change': '150ms', 'card-flip': '450ms', 'surface-enter': '250ms' },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'card-flip': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
      screens: { xs: '400px' },
    },
  },
  plugins: [],
};
