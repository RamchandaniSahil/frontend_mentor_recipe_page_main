/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{html,js}"],
    theme: {
        extend: {
            fontFamily: {
                outfit: ["Outfit", "sans-serif"],
                youngserif: ['"Young Serif"', "serif"],
            },
        },
    },
    plugins: [],
};
