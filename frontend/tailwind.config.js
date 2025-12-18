import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: { extend: {} 
},
  plugins: [daisyui],
  daisyui: {
    themes: ["forest"],
  },
};
