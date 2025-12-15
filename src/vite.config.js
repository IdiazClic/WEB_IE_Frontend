import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Aseguramos que la base de la ruta sea la raíz para evitar problemas en /src/main.jsx
  base: '/', 
  server: {
    // Si tu Backend está en el puerto 3000, Vite debe proxy las peticiones de la API
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
});

