import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base '/' works for the root user-site repo GowthamMuddusetty.github.io
export default defineConfig({
    plugins: [react()],
    base: '/',
});
