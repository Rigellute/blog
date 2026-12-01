/** @type {import('prettier').Options} */
module.exports = {
  singleQuote: true,
  semi: false,
  // prettier-plugin-tailwindcss must be last so it can wrap the Astro parser.
  plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],
  // Tailwind v4: class sorting reads the theme from the stylesheet, not a JS config.
  tailwindStylesheet: './src/styles/global.css',
}
