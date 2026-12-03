import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
plugins: [react()],
base: '/examen_front/', // https://github.com/Gabo17x/examen_front.git
});