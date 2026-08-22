import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  base: "/my-Quiz-app/",

  plugins: [
    tailwindcss(),
  ],

  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        home: resolve(__dirname, "home.html"),
        english: resolve(__dirname, "english.html"),
        jscode: resolve(__dirname, "jscode.html"),
        marvel: resolve(__dirname, "marvel.html"),
        math: resolve(__dirname, "math.html"),
        summary: resolve(__dirname, "summary.html"),
      },
    },
  },
});