import { defineConfig } from "vite";
import path from "path";

export default {
  root: "./",

  resolve: {
    alias: {
      loomjs: path.resolve(__dirname, "./src/LoomJS/src/index.tsx"),
      types: path.resolve(__dirname, "./src/types.tsx"),
      request: path.resolve(__dirname, "./src/request.tsx"),
      globals: path.resolve(__dirname, "./src/globals.tsx"),
    },
  },
};
