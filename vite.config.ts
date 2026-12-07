import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-lottie': ['@lottiefiles/dotlottie-react'],
          'vendor-icons': ['@phosphor-icons/react'],
        },
      },
    },
  },
});
