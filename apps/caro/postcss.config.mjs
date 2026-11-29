/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    // Next.js added vendor prefixes on its own; plain Vite only runs the plugins listed here.
    autoprefixer: {},
  },
};

export default config;
