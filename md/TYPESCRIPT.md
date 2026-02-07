# TypeScript 支持

## 📦 类型声明文件

`devtools-workspace` 现已完全支持 TypeScript，提供了完整的类型定义文件（.d.ts）。

## 🎯 类型声明文件列表

- `src/index.d.ts` - 核心 API 类型定义
- `vite-plugin.d.ts` - Vite 插件类型定义
- `webpack-plugin.d.ts` - Webpack 插件类型定义
- `rollup-plugin.d.ts` - Rollup 插件类型定义
- `next-plugin.d.ts` - Next.js 插件类型定义

## 📝 使用示例

### 核心 API（TypeScript）

```typescript
import {
  createWorkspaceConfig,
  checkWorkspaceConfig,
  removeWorkspaceConfig,
  autoInit,
  type CreateWorkspaceConfigOptions,
  type CreateWorkspaceConfigResult
} from 'devtools-workspace';

// 创建配置（带类型提示）
const result: CreateWorkspaceConfigResult = createWorkspaceConfig({
  root: './my-project',
  uuid: 'custom-uuid',
  force: false
});

if (result.success) {
  console.log('配置文件创建成功:', result.path);
  console.log('UUID:', result.config?.workspace.uuid);
}
```

### Vite 插件（TypeScript）

```typescript
import { defineConfig } from 'vite';
import vitePluginDevtoolsWorkspace from 'devtools-workspace/vite-plugin';
import type { VitePluginDevtoolsWorkspaceOptions } from 'devtools-workspace/vite-plugin';

const options: VitePluginDevtoolsWorkspaceOptions = {
  root: process.cwd(),
  force: false
};

export default defineConfig({
  plugins: [
    vitePluginDevtoolsWorkspace(options)
  ]
});
```

### Webpack 插件（TypeScript）

```typescript
import type { Configuration } from 'webpack';
import WebpackDevtoolsWorkspacePlugin from 'devtools-workspace/webpack-plugin';
import type { WebpackDevtoolsWorkspacePluginOptions } from 'devtools-workspace/webpack-plugin';

const options: WebpackDevtoolsWorkspacePluginOptions = {
  root: process.cwd(),
  force: false
};

const config: Configuration = {
  plugins: [
    new WebpackDevtoolsWorkspacePlugin(options)
  ]
};
```

### Rollup 插件（TypeScript）

```typescript
import type { RollupOptions } from 'rollup';
import rollupPluginDevtoolsWorkspace from 'devtools-workspace/rollup-plugin';
import type { RollupPluginDevtoolsWorkspaceOptions } from 'devtools-workspace/rollup-plugin';

const options: RollupPluginDevtoolsWorkspaceOptions = {
  root: process.cwd(),
  force: false
};

const config: RollupOptions = {
  plugins: [
    rollupPluginDevtoolsWorkspace(options)
  ]
};
```

### Next.js 插件（TypeScript）

```typescript
import type { NextConfig } from 'next';
import withDevtoolsWorkspace from 'devtools-workspace/next-plugin';
import type { NextPluginDevtoolsWorkspaceOptions } from 'devtools-workspace/next-plugin';

const options: NextPluginDevtoolsWorkspaceOptions = {
  root: process.cwd(),
  force: false
};

const nextConfig: NextConfig = withDevtoolsWorkspace({
  reactStrictMode: true,
}, options);

export default nextConfig;
```

## 🔍 类型定义

### 核心类型

```typescript
// 创建配置选项
interface CreateWorkspaceConfigOptions {
  root?: string;
  uuid?: string;
  force?: boolean;
}

// 工作区配置
interface WorkspaceConfig {
  workspace: {
    root: string;
    uuid: string;
  };
}

// 创建配置结果
interface CreateWorkspaceConfigResult {
  success: boolean;
  message: string;
  path: string;
  config?: WorkspaceConfig;
}

// 项目类型信息
interface ProjectInfo {
  root: string;
  type: string;
  buildTool: string | null;
  framework: string | null;
  hasPackageJson: boolean;
  configFiles: string[];
}
```

## ✅ 类型检查

TypeScript 会自动：
- ✅ 提供类型提示和自动补全
- ✅ 检查参数类型
- ✅ 检查返回值类型
- ✅ 检测类型错误

## 📚 更多示例

查看 `examples/typescript-example.ts` 获取完整的使用示例。

## 🔗 相关链接

- [TypeScript 官方文档](https://www.typescriptlang.org/)
- [项目 README](../README.md)
- [版本支持说明](./VERSIONS.md)
