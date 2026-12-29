import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-dom', test: /node_modules[\\/]react-dom(?:\/|$)/ },
            { name: 'react-core', test: /node_modules[\\/]react(?:\/|$)/ },
            { name: 'router', test: /node_modules[\\/]react-router-dom(?:\/|$)/ },
            { name: 'katex', test: /node_modules[\\/]katex(?:\/|$)/ },
          ],
        },
      },
    },
  },
});