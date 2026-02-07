/**
 * TypeScript 使用示例
 * 
 * 演示如何在 TypeScript 项目中使用 devtools-workspace
 */

// 1. 导入核心 API（带类型支持）
import {
  createWorkspaceConfig,
  checkWorkspaceConfig,
  removeWorkspaceConfig,
  autoInit,
  type CreateWorkspaceConfigOptions,
  type CreateWorkspaceConfigResult
} from 'devtools-workspace';

// 2. 使用核心 API
const result: CreateWorkspaceConfigResult = createWorkspaceConfig({
  root: './my-project',
  uuid: 'custom-uuid',
  force: false
});

if (result.success) {
  console.log('配置文件创建成功:', result.path);
  console.log('UUID:', result.config?.workspace.uuid);
}

// 3. 检查配置
const check = checkWorkspaceConfig('./my-project');
if (check.exists) {
  console.log('配置文件存在:', check.path);
}

// 4. 自动初始化
const initResult = autoInit({
  root: './my-project',
  force: false
});

if (initResult.projectInfo) {
  console.log('项目类型:', initResult.projectInfo.type);
  console.log('构建工具:', initResult.projectInfo.buildTool);
}

// ============================================
// Vite 插件使用示例
// ============================================

import { defineConfig } from 'vite';
import vitePluginDevtoolsWorkspace from 'devtools-workspace/vite-plugin';
import type { VitePluginDevtoolsWorkspaceOptions } from 'devtools-workspace/vite-plugin';

const viteOptions: VitePluginDevtoolsWorkspaceOptions = {
  root: process.cwd(),
  force: false
};

export default defineConfig({
  plugins: [
    vitePluginDevtoolsWorkspace(viteOptions)
  ]
});

// ============================================
// Webpack 插件使用示例
// ============================================

import type { Configuration } from 'webpack';
import WebpackDevtoolsWorkspacePlugin from 'devtools-workspace/webpack-plugin';
import type { WebpackDevtoolsWorkspacePluginOptions } from 'devtools-workspace/webpack-plugin';

const webpackOptions: WebpackDevtoolsWorkspacePluginOptions = {
  root: process.cwd(),
  force: false
};

const webpackConfig: Configuration = {
  plugins: [
    new WebpackDevtoolsWorkspacePlugin(webpackOptions)
  ]
};

// ============================================
// Rollup 插件使用示例
// ============================================

import type { RollupOptions } from 'rollup';
import rollupPluginDevtoolsWorkspace from 'devtools-workspace/rollup-plugin';
import type { RollupPluginDevtoolsWorkspaceOptions } from 'devtools-workspace/rollup-plugin';

const rollupOptions: RollupPluginDevtoolsWorkspaceOptions = {
  root: process.cwd(),
  force: false
};

const rollupConfig: RollupOptions = {
  plugins: [
    rollupPluginDevtoolsWorkspace(rollupOptions)
  ]
};

// ============================================
// Next.js 插件使用示例
// ============================================

import type { NextConfig } from 'next';
import withDevtoolsWorkspace from 'devtools-workspace/next-plugin';
import type { NextPluginDevtoolsWorkspaceOptions } from 'devtools-workspace/next-plugin';

const nextOptions: NextPluginDevtoolsWorkspaceOptions = {
  root: process.cwd(),
  force: false
};

const nextConfig: NextConfig = withDevtoolsWorkspace({
  reactStrictMode: true,
}, nextOptions);

export default nextConfig;
