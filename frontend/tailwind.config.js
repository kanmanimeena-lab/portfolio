/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#171C2F",
        darknavy: "#20263A",
        orange: "#F97316",
        softorange: "#FB923C",
        cream: "#FAF7F2",
        bodytext: "#293044",
        muted: "#9296A3",
      },
    },
  },
  plugins: [],
}
