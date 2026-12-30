import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Fonts are fetched as files; inlining small ones would bloat the script.
    build: { assetsInlineLimit: (file) => (file.endsWith('.woff') ? false : undefined) },
});
