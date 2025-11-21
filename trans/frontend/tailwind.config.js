/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,tsx,ts,jsx,js}", "./index.html"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(250, 247, 232)", // #FAF7E8
        lightyellow: "rgb(243, 234, 209)", // #F3EAD1
        darkyellow: "rgb(172, 136, 28)",
        lightblue: "rgb(180, 216, 199)", // #B4D8C7
        blue: "rgb(77, 106, 143)", // #4D6A8F
        bluedark: "rgb(32, 43, 68)", // #202b44
      },
      fontFamily: {
        jua: ["Jua", "sans-serif"],
        arabic: ["Noto Sans Arabic", "sans-serif"],
        elegent: ["Parkinsans", "sans-serif"],
        sanspro: ["IBM Plex Sans", "sans-serif"],
      },
      blur: {
        xs: "1px",
        sm: "2px",
        md: "4px",
        lg: "8px",
        xl: "16px",
        "2xl": "24px",
        "3xl": "40px",
      },
    },
  },
};
