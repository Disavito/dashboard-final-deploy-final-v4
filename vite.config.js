import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            // Alias para rutas internas del proyecto (ej. '@/components')
            '@': path.resolve(__dirname, './src'),
            // Forzar que 'react' y 'react-dom' siempre resuelvan a la misma instancia
            'react': path.resolve(__dirname, 'node_modules/react'),
            'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
        },
    },
});
