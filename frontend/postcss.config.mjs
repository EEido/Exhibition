const config = {
  plugins: {
    // <-- This needs to be an object, not an array
    tailwindcss: {}, // <-- Correct way to include the Tailwind CSS PostCSS plugin
    autoprefixer: {}, // <-- Crucial for cross-browser compatibility
  },
};

export default config;
