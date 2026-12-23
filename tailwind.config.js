/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');
const palette = require('tailwindcss/colors');

// Dark mode works by theme variables, not by a `dark:` class on every element.
// Each color utility the site uses (text-gray-700, bg-white, border-gray-200, ...)
// reads a CSS variable; :root holds the light value and html.dark the dark one.
// Light values are Tailwind's own, so the light site renders exactly as before.
// To dark-mode a new shade, add it to THEMED below with its dark value.

const CRIMSON = '#A51C30';
const CRIMSON_DARK = '#8B1A2B';
const ETH = '#215CAF';
const ETH_DARK = '#1A4A8F';
const ETH_50 = '#EDF3FA';

// The tinted chips (bg-blue-100 text-blue-800, ...) on Research and Teaching.
const CHIP_HUES = ['red', 'green', 'blue', 'cyan', 'indigo', 'orange', 'pink', 'purple', 'yellow'];

// variable name -> [light, dark]
const THEMED = {
  // Surfaces. In both modes white is the page and cards, gray-50 a recessed band.
  'bg-surface': ['#ffffff', '#171a21'],
  'bg-gray-50': [palette.gray[50], '#0f1115'],
  'bg-gray-100': [palette.gray[100], '#1f232b'],
  'bg-gray-200': [palette.gray[200], '#2a2f38'],
  'bg-eth-50': [ETH_50, '#16243b'],
  // Text, lightest to darkest in light mode, reversed in dark.
  'tx-gray-400': [palette.gray[400], '#7d8592'],
  'tx-gray-500': [palette.gray[500], '#9aa1ad'],
  'tx-gray-600': [palette.gray[600], '#b4bac4'],
  'tx-gray-700': [palette.gray[700], '#d1d5db'],
  'tx-gray-800': [palette.gray[800], '#e5e7eb'],
  'tx-gray-900': [palette.gray[900], '#f3f4f6'],
  // Crimson and ETH blue as text: lightened in dark so they read on dark surfaces.
  // As fills (buttons, badges with white text) they keep their brand values.
  'tx-crimson': [CRIMSON, '#f2808f'],
  'tx-crimson-dark': [CRIMSON_DARK, '#f8a8b2'],
  'tx-eth': [ETH, '#82aaeb'],
  'tx-eth-dark': [ETH_DARK, '#a9c4f2'],
  // Borders.
  'bd-gray-100': [palette.gray[100], '#252a33'],
  'bd-gray-200': [palette.gray[200], '#2f3540'],
  'bd-gray-300': [palette.gray[300], '#3d4451'],
  'bd-gray-500': [palette.gray[500], '#7d8592'],
  'bg-red-50': [palette.red[50], palette.red[950]],
  'tx-red-600': [palette.red[600], palette.red[300]],
};
for (const hue of CHIP_HUES) {
  THEMED[`bg-${hue}-100`] = [palette[hue][100], palette[hue][950]];
  THEMED[`tx-${hue}-800`] = [palette[hue][800], palette[hue][200]];
}

const channels = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(' ');
};
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const themedVars = (index) =>
  Object.fromEntries(Object.entries(THEMED).map(([name, pair]) => [`--${name}`, channels(pair[index])]));

const shades = (prefix, hue, list) => Object.fromEntries(list.map((s) => [s, v(`${prefix}-${hue}-${s}`)]));
const chips = (prefix, shade) =>
  Object.fromEntries(CHIP_HUES.map((hue) => [hue, { [shade]: v(`${prefix}-${hue}-${shade}`) }]));
const merge = (...objs) => {
  const out = {};
  for (const o of objs)
    for (const [k, val] of Object.entries(o))
      out[k] = typeof val === 'string' ? val : { ...(out[k] || {}), ...val };
  return out;
};

const surfaceBackgrounds = {
  surface: v('bg-surface'),
  gray: shades('bg', 'gray', [50, 100, 200]),
  eth: { 50: v('bg-eth-50') },
};

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Harvard crimson, previously hardcoded as #A51C30 throughout the site
        crimson: {
          DEFAULT: CRIMSON,
          dark: CRIMSON_DARK,
        },
        // ETH Zurich corporate design blue, used only for sabbatical-related surfaces
        eth: {
          DEFAULT: ETH,
          dark: ETH_DARK,
          50: ETH_50,
        },
        surface: '#ffffff',
      },
      textColor: merge(
        {
          gray: shades('tx', 'gray', [400, 500, 600, 700, 800, 900]),
          crimson: { DEFAULT: v('tx-crimson'), dark: v('tx-crimson-dark') },
          eth: { DEFAULT: v('tx-eth'), dark: v('tx-eth-dark') },
          red: { 600: v('tx-red-600') },
        },
        chips('tx', 800),
      ),
      backgroundColor: merge(surfaceBackgrounds, { red: { 50: v('bg-red-50') } }, chips('bg', 100)),
      gradientColorStops: surfaceBackgrounds,
      borderColor: {
        DEFAULT: v('bd-gray-200'),
        gray: shades('bd', 'gray', [100, 200, 300, 500]),
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    plugin(({ addBase }) => {
      addBase({
        ':root': { ...themedVars(0), colorScheme: 'light' },
        'html.dark': { ...themedVars(1), colorScheme: 'dark' },
        // The page itself, and text that carries no color class.
        html: { backgroundColor: 'rgb(var(--bg-surface))', color: palette.black },
        'html.dark body': { color: '#e5e7eb' },
      });
    }),
  ],
}
