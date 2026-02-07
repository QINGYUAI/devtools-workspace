# devtools-workspace 插件总结

## 📦 插件概述

`devtools-workspace` 是一个**通用 npm 插件**，用于自动创建 Chrome DevTools Automatic Workspace Folders 配置文件，让开发者能够在 Chrome DevTools 中直接编辑和保存项目文件。

**✨ 支持所有项目类型** - Vite、Webpack、Rollup、Next.js、React、Vue、Angular、Svelte 等

## ✨ 主要功能

1. **自动创建配置文件** - 自动生成 `.well-known/appspecific/com.chrome.devtools.json`
2. **智能项目检测** - 自动检测项目类型（Vite、Webpack、Rollup、Next.js 等）
3. **多种使用方式** - 支持 CLI、编程 API、以及各种构建工具插件
4. **全项目类型支持** - 支持所有主流构建工具和框架
5. **灵活配置** - 支持自定义项目路径和 UUID
6. **完整工具链** - 提供创建、检查、删除等完整功能

## 🚀 快速开始

### 安装

```bash
npm install --save-dev devtools-workspace
```

### 使用 CLI（推荐 - 支持所有项目类型）

```bash
# 自动检测项目类型并配置（最简单）
npx devtools-workspace auto

# 或手动创建配置
npx devtools-workspace init
```

### 使用构建工具插件

#### Vite
```javascript
import vitePluginDevtoolsWorkspace from 'devtools-workspace/vite-plugin';
export default { plugins: [vitePluginDevtoolsWorkspace()] }
```

#### Webpack
```javascript
const WebpackDevtoolsWorkspacePlugin = require('devtools-workspace/webpack-plugin');
module.exports = { plugins: [new WebpackDevtoolsWorkspacePlugin()] }
```

#### Rollup
```javascript
import rollupPluginDevtoolsWorkspace from 'devtools-workspace/rollup-plugin';
export default { plugins: [rollupPluginDevtoolsWorkspace()] }
```

#### Next.js
```javascript
const withDevtoolsWorkspace = require('devtools-workspace/next-plugin');
module.exports = withDevtoolsWorkspace({});
```

### 使用编程 API

```javascript
const { createWorkspaceConfig, autoInit } = require('devtools-workspace');

// 自动检测并配置
autoInit({ root: './my-project' });

// 或手动创建
createWorkspaceConfig({ root: './my-project' });
```

## 📋 功能列表

- ✅ **CLI 命令行工具**（init, auto, check, remove）
- ✅ **智能项目检测**（自动识别 Vite、Webpack、Rollup、Next.js 等）
- ✅ **编程 API**（createWorkspaceConfig, autoInit, checkWorkspaceConfig, removeWorkspaceConfig）
- ✅ **Vite 插件**支持
- ✅ **Webpack 插件**支持
- ✅ **Rollup 插件**支持
- ✅ **Next.js 插件**支持
- ✅ **自动生成 UUID v4**
- ✅ **支持强制覆盖配置**
- ✅ **完整的错误处理**
- ✅ **详细的使用文档**

## 📁 项目结构

```
plugin/
├── bin/devtools-workspace.js    # CLI 工具
├── src/
│   ├── index.js                 # 核心 API
│   └── detect-project.js        # 项目类型检测
├── vite-plugin.js               # Vite 插件
├── webpack-plugin.js            # Webpack 插件
├── rollup-plugin.js             # Rollup 插件
├── next-plugin.js               # Next.js 插件
├── examples/                    # 使用示例（Vite、Webpack、Rollup、Next.js）
├── README.md                    # 主文档
├── SUPPORTED_PROJECTS.md        # 支持的项目类型文档
└── package.json                 # 包配置
```

## 🎯 使用场景

1. **开发调试** - 在 DevTools 中直接编辑源代码
2. **快速修复** - 无需切换编辑器即可修改代码
3. **团队协作** - 统一开发环境配置
4. **CI/CD** - 自动化配置管理
5. **多项目支持** - 适用于任何类型的项目（Vite、Webpack、Rollup、Next.js 等）

## 🌟 支持的构建工具和框架

- ✅ Vite
- ✅ Webpack
- ✅ Rollup
- ✅ Next.js
- ✅ Create React App
- ✅ Vue CLI
- ✅ Angular
- ✅ Svelte / SvelteKit
- ✅ Nuxt.js
- ✅ Parcel
- ✅ 静态服务器（serve, http-server）
- ✅ 任何 Node.js 项目

## 📚 文档

- **README.md** - 完整的使用文档和 API 参考
- **USAGE.md** - 详细使用指南和常见问题
- **STRUCTURE.md** - 项目结构说明
- **CHANGELOG.md** - 版本更新日志

## 🔧 技术栈

- Node.js >= 14.0.0
- uuid ^11.1.0
- Vite (可选，用于插件支持)

## 📝 下一步

1. ✅ 支持所有项目类型
2. ✅ 添加 Webpack 插件支持
3. ✅ 添加 Rollup 插件支持
4. ✅ 添加 Next.js 插件支持
5. ✅ 添加智能项目检测
6. ⏳ 发布到 npm
7. ⏳ 添加更多测试用例
8. ⏳ 添加 TypeScript 类型定义

## 📄 许可证

MIT License
