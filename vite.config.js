import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css:{
    //개발자모드에서 줄번호를 찾을 수 있게해줌
    devSourcemap:true
  }
})
