

module.exports = {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                montserrat:["var(--font-montserrat)", "sans-serif"],
            },
        },
    },
    plugins: [],
};