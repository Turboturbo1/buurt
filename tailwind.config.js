/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette copied from the original site
        cream: '#FBFAF9',   // page background
        ink: '#12211C',     // dark text / near-black green
        forest: '#2D7654',  // primary accent green
        sage: '#677E77',    // muted secondary text
        beige: '#E5E2DC',   // borders / dividers
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}
