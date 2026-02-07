/**
 * Next.js 插件类型定义
 */

import type { NextConfig } from 'next';

/**
 * Next.js 插件选项
 */
export interface NextPluginDevtoolsWorkspaceOptions {
  /** 项目根目录（默认：process.cwd()） */
  root?: string;
  /** 自定义 UUID（可选） */
  uuid?: string;
  /** 是否强制覆盖（默认：false） */
  force?: boolean;
}

/**
 * Next.js 插件配置函数
 * @param nextConfig - Next.js 配置对象
 * @param options - 插件选项
 * @returns Next.js 配置对象
 */
declare function withDevtoolsWorkspace(
  nextConfig?: NextConfig,
  options?: NextPluginDevtoolsWorkspaceOptions
): NextConfig;

export = withDevtoolsWorkspace;
export default withDevtoolsWorkspace;
