/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{html,js}',
    './node_modules/tw-elements/dist/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: () => ({
        brand: '#161616',
        primary: '#97A4B1',
        secondary: '#F3F4F6',
        darkShade: '#8C8C8C',
        lightShade: '#FFFFFF',
        accent: '#5a4735',
      }),
      fontFamily: () => ({
        primary: 'Montserrat,sans-serif',
        secondary: 'Poppins, sans-serif',
      }),
      fontSize: ({ theme }) => ({
        ...theme,
        extraLarge: '40px',
      }),
    },
  },

  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')],
};
