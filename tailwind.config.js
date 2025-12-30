module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    ({ addComponents }) => {
      addComponents({
        '.kids-card': {
          padding: '1rem',
          borderRadius: '20px',
          border: '4px solid #FFD700',
        },
      })
    },
  ],
}