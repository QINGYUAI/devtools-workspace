/**
 * Webpack 插件类型定义
 */

import type { Compiler } from 'webpack';

/**
 * Webpack 插件选项
 */
export interface WebpackDevtoolsWorkspacePluginOptions {
  /** 项目根目录（默认：process.cwd()） */
  root?: string;
  /** 自定义 UUID（可选） */
  uuid?: string;
  /** 是否强制覆盖（默认：false） */
  force?: boolean;
}

/**
 * Webpack DevTools Workspace 插件
 */
declare class WebpackDevtoolsWorkspacePlugin {
  constructor(options?: WebpackDevtoolsWorkspacePluginOptions);
  
  /**
   * 应用插件到 webpack 编译器
   * @param compiler - webpack 编译器实例
   */
  apply(compiler: Compiler): void;
}

export = WebpackDevtoolsWorkspacePlugin;
export default WebpackDevtoolsWorkspacePlugin;
