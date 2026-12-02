import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Videos under 4 KB would be inlined as base64 by default; keep every video as a real file.
  build: { assetsInlineLimit: 0 },
});
