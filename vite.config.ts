import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The whole app is built into one index.html, so it can be hosted anywhere
// or simply opened by double-clicking the file.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
});