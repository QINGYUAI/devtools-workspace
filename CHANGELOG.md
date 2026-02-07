# 更新日志

## [1.0.2] - 2025-02-07

### 新增功能

- ✨ 添加 TypeScript 类型声明文件（.d.ts）
  - `src/index.d.ts` - 核心 API 类型定义
  - `vite-plugin.d.ts` - Vite 插件类型定义
  - `webpack-plugin.d.ts` - Webpack 插件类型定义
  - `rollup-plugin.d.ts` - Rollup 插件类型定义
  - `next-plugin.d.ts` - Next.js 插件类型定义
- 📦 更新 package.json 添加 types 字段和 exports 类型支持
- 🔧 完善类型定义，支持 TypeScript 项目使用

### 改进

- ✅ 解决 TypeScript 项目中的类型错误
- ✅ 提供完整的类型提示和自动补全
- ✅ 支持所有插件的类型检查

## [1.0.1] - 2025-02-07

### 改进

- 🔧 放宽版本限制，提高兼容性
  - Vite: `>=3.0.0`（之前：`^3.0.0 || ^4.0.0 || ^5.0.0`）
  - Webpack: `>=4.0.0`（之前：`^4.0.0 || ^5.0.0`）
  - Rollup: `>=2.0.0`（之前：`^2.0.0 || ^3.0.0 || ^4.0.0`）
  - Next.js: `>=12.0.0`（之前：`^12.0.0 || ^13.0.0 || ^14.0.0`）
- 📚 完善文档
  - 添加版本要求说明到 README.md
  - 更新 VERSIONS.md 文档
  - 新增 VERSION_POLICY.md 版本策略文档

### 变更说明

版本限制从精确版本范围改为最低版本要求，现在支持：
- ✅ 最低版本及以上的所有版本
- ✅ 未来发布的新版本（自动兼容）
- ✅ 更好的版本兼容性和灵活性

## [1.0.0] - 2025-02-07

### 🎉 首次发布

- ✅ 包已成功发布到 npm（2025-02-07）
- 📦 包名：`devtools-workspace`
- 🔗 npm 地址：https://www.npmjs.com/package/devtools-workspace
- 📦 包大小：8.0 kB（压缩后），31.1 kB（解压后）

### 新增功能

- ✨ 初始版本发布
- ✨ CLI 命令行工具支持（init, check, remove）
- ✨ 编程 API 支持（createWorkspaceConfig, checkWorkspaceConfig, removeWorkspaceConfig）
- ✨ Vite 插件支持
- ✨ 自动生成 UUID v4
- ✨ 支持强制覆盖已存在的配置文件
- ✨ 完整的文档和使用示例

### 功能特性

- 自动创建 `.well-known/appspecific/com.chrome.devtools.json` 配置文件
- 支持自定义项目根目录和 UUID
- 提供配置检查和删除功能
- 与 Vite 开发服务器无缝集成
