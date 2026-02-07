# 版本支持说明

## 📦 项目版本

- **当前版本**: `1.0.0`
- **发布日期**: 2025-02-07
- **npm 包名**: `devtools-workspace`
- **npm 地址**: https://www.npmjs.com/package/devtools-workspace

## 🟢 Node.js 版本要求

- **最低版本**: Node.js >= 14.0.0
- **推荐版本**: Node.js >= 16.0.0 或更高

### 测试环境

- ✅ Node.js 14.x
- ✅ Node.js 16.x
- ✅ Node.js 18.x
- ✅ Node.js 20.x
- ✅ Node.js 24.x

## 🔧 构建工具版本支持

### Vite

- ✅ Vite 3.x 及以上版本
- ✅ 支持 Vite 3.x, 4.x, 5.x 及未来版本

**配置示例**：
```javascript
import vitePluginDevtoolsWorkspace from 'devtools-workspace/vite-plugin';
```

### Webpack

- ✅ Webpack 4.x 及以上版本
- ✅ 支持 Webpack 4.x, 5.x 及未来版本

**配置示例**：
```javascript
const WebpackDevtoolsWorkspacePlugin = require('devtools-workspace/webpack-plugin');
```

### Rollup

- ✅ Rollup 2.x 及以上版本
- ✅ 支持 Rollup 2.x, 3.x, 4.x 及未来版本

**配置示例**：
```javascript
import rollupPluginDevtoolsWorkspace from 'devtools-workspace/rollup-plugin';
```

### Next.js

- ✅ Next.js 12.x 及以上版本
- ✅ 支持 Next.js 12.x, 13.x, 14.x 及未来版本

**配置示例**：
```javascript
const withDevtoolsWorkspace = require('devtools-workspace/next-plugin');
```

## 🌐 Chrome DevTools 版本要求

### 最低要求

- **Chrome Canary**: M-135 或更高版本
- **推荐版本**: M-136+（功能标志默认启用）

### 功能标志

在 M-136+ 版本中，功能标志默认已启用。对于较早版本（M-135），需要在 `chrome://flags` 中启用：

- `devtools-project-settings`
- `devtools-automatic-workspace-folders`

或使用命令行启动：

```bash
google-chrome-canary --enable-features=DevToolsWellKnown,DevToolsAutomaticFileSystems
```

## 📚 依赖版本

### 核心依赖

- **uuid**: `^11.1.0`

### 可选依赖（Peer Dependencies）

这些依赖是可选的，只有在使用对应的构建工具时才需要：

- **vite**: `^3.0.0 || ^4.0.0 || ^5.0.0`（可选）
- **webpack**: `^4.0.0 || ^5.0.0`（可选）
- **rollup**: `^2.0.0 || ^3.0.0 || ^4.0.0`（可选）
- **next**: `^12.0.0 || ^13.0.0 || ^14.0.0`（可选）

## 🎯 框架支持

### Vue

- ✅ Vue CLI（所有版本）
- ✅ Vue 2.x
- ✅ Vue 3.x
- ✅ Nuxt.js（所有版本）

### React

- ✅ Create React App（所有版本）
- ✅ React 16.x
- ✅ React 17.x
- ✅ React 18.x

### Angular

- ✅ Angular 12+
- ✅ Angular CLI（所有版本）

### Svelte

- ✅ Svelte 3.x
- ✅ Svelte 4.x
- ✅ SvelteKit（所有版本）

## 📋 版本兼容性矩阵

| 构建工具 | 最低版本 | 支持版本范围 | 插件路径 |
|---------|---------|------------|---------|
| Vite | 3.0.0 | >= 3.0.0 | `devtools-workspace/vite-plugin` |
| Webpack | 4.0.0 | >= 4.0.0 | `devtools-workspace/webpack-plugin` |
| Rollup | 2.0.0 | >= 2.0.0 | `devtools-workspace/rollup-plugin` |
| Next.js | 12.0.0 | >= 12.0.0 | `devtools-workspace/next-plugin` |

**注意**：版本限制已放宽，支持最低版本及以上的所有版本，包括未来版本。

## 🔄 更新策略

### 语义化版本

项目遵循 [语义化版本](https://semver.org/) 规范：

- **主版本号**（MAJOR）：不兼容的 API 修改
- **次版本号**（MINOR）：向下兼容的功能性新增
- **修订号**（PATCH）：向下兼容的问题修正

### 版本更新计划

- **1.x.x**: 稳定版本，支持所有主要构建工具
- **2.x.x**: 计划中，可能添加更多功能和优化

## ⚠️ 已知限制

1. **Chrome DevTools**: 仅在 `localhost` 上工作
2. **Node.js**: 需要 Node.js 14.0.0 或更高版本
3. **配置文件路径**: 必须是绝对路径
4. **UUID**: 必须是有效的 UUID v4 格式

## 📝 版本历史

查看 [CHANGELOG.md](../CHANGELOG.md) 了解详细的版本更新历史。

## 🔗 相关链接

- [npm 包页面](https://www.npmjs.com/package/devtools-workspace)
- [Chrome DevTools 文档](https://chromium.googlesource.com/devtools/devtools-frontend/+/main/docs/ecosystem/automatic_workspace_folders.md)
- [项目 README](../README.md)
