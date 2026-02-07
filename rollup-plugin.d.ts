/**
 * Rollup 插件类型定义
 */

import type { Plugin } from 'rollup';

/**
 * Rollup 插件选项
 */
export interface RollupPluginDevtoolsWorkspaceOptions {
  /** 项目根目录（默认：process.cwd()） */
  root?: string;
  /** 自定义 UUID（可选） */
  uuid?: string;
  /** 是否强制覆盖（默认：false） */
  force?: boolean;
}

/**
 * Rollup 插件工厂函数
 * @param options - 插件选项
 * @returns Rollup 插件对象
 */
declare function rollupPluginDevtoolsWorkspace(
  options?: RollupPluginDevtoolsWorkspaceOptions
): Plugin;

export default rollupPluginDevtoolsWorkspace;
export { rollupPluginDevtoolsWorkspace };
