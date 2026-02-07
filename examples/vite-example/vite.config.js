import { defineConfig } from 'vite';
import vitePluginDevtoolsWorkspace from '../../vite-plugin.js';

export default defineConfig({
  plugins: [
    vitePluginDevtoolsWorkspace({
      // root: process.cwd(),  // 可选，默认当前目录
      // uuid: 'custom-uuid',  // 可选，默认自动生成
      // force: false           // 可选，是否强制覆盖
    })
  ],
  server: {
    port: 3000
  }
});
