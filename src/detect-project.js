/**
 * 项目类型检测工具
 * 
 * 自动检测项目使用的构建工具和框架类型
 */

const fs = require('fs');
const path = require('path');

/**
 * 检测项目类型
 * @param {string} root - 项目根目录（默认：当前工作目录）
 * @returns {Object} 项目类型信息
 */
function detectProjectType(root = process.cwd()) {
  const rootPath = path.isAbsolute(root) ? root : path.resolve(root);
  const packageJsonPath = path.join(rootPath, 'package.json');
  
  const result = {
    root: rootPath,
    type: 'unknown',
    buildTool: null,
    framework: null,
    hasPackageJson: false,
    configFiles: []
  };

  // 检查 package.json
  if (fs.existsSync(packageJsonPath)) {
    result.hasPackageJson = true;
    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
      const dependencies = {
        ...(packageJson.dependencies || {}),
        ...(packageJson.devDependencies || {}),
        ...(packageJson.peerDependencies || {})
      };

      // 检测构建工具
      if (dependencies.vite) {
        result.buildTool = 'vite';
        result.type = 'vite';
      } else if (dependencies.webpack || dependencies['webpack-cli']) {
        result.buildTool = 'webpack';
        result.type = 'webpack';
      } else if (dependencies.rollup) {
        result.buildTool = 'rollup';
        result.type = 'rollup';
      } else if (dependencies.parcel) {
        result.buildTool = 'parcel';
        result.type = 'parcel';
      } else if (dependencies['@vitejs/plugin-react'] || dependencies['@vitejs/plugin-vue']) {
        result.buildTool = 'vite';
        result.type = 'vite';
      }

      // 检测框架
      if (dependencies.next) {
        result.framework = 'nextjs';
        result.type = 'nextjs';
      } else if (dependencies['react-scripts'] || dependencies['react']) {
        result.framework = 'react';
        if (!result.buildTool) {
          result.buildTool = 'create-react-app';
          result.type = 'create-react-app';
        }
      } else if (dependencies.vue || dependencies['@vue/cli-service']) {
        result.framework = 'vue';
        if (!result.buildTool && dependencies['@vue/cli-service']) {
          result.buildTool = 'vue-cli';
          result.type = 'vue-cli';
        }
      } else if (dependencies.angular || dependencies['@angular/core']) {
        result.framework = 'angular';
        result.type = 'angular';
      } else if (dependencies.svelte || dependencies['svelte-kit']) {
        result.framework = 'svelte';
        result.type = 'svelte';
      }

      // 检测其他工具
      if (dependencies.serve || dependencies['http-server']) {
        if (!result.buildTool) {
          result.buildTool = 'static-server';
          result.type = 'static';
        }
      }
    } catch (e) {
      // 忽略解析错误
    }
  }

  // 检测配置文件
  const configFiles = [
    'vite.config.js', 'vite.config.ts', 'vite.config.mjs',
    'webpack.config.js', 'webpack.config.ts',
    'rollup.config.js', 'rollup.config.ts',
    'next.config.js', 'next.config.ts',
    'nuxt.config.js', 'nuxt.config.ts',
    'angular.json',
    'svelte.config.js',
    'parcel.config.js',
    'vue.config.js',
    'craco.config.js'
  ];

  configFiles.forEach(file => {
    const filePath = path.join(rootPath, file);
    if (fs.existsSync(filePath)) {
      result.configFiles.push(file);
    }
  });

  // 根据配置文件进一步确定类型
  if (result.type === 'unknown' && result.configFiles.length > 0) {
    const configFile = result.configFiles[0];
    if (configFile.startsWith('vite.config')) {
      result.buildTool = 'vite';
      result.type = 'vite';
    } else if (configFile.startsWith('webpack.config')) {
      result.buildTool = 'webpack';
      result.type = 'webpack';
    } else if (configFile.startsWith('rollup.config')) {
      result.buildTool = 'rollup';
      result.type = 'rollup';
    } else if (configFile.startsWith('next.config')) {
      result.framework = 'nextjs';
      result.type = 'nextjs';
    } else if (configFile.startsWith('nuxt.config')) {
      result.framework = 'nuxt';
      result.type = 'nuxt';
    } else if (configFile === 'angular.json') {
      result.framework = 'angular';
      result.type = 'angular';
    }
  }

  // 如果没有检测到特定类型，默认为通用项目
  if (result.type === 'unknown') {
    result.type = 'generic';
  }

  return result;
}

module.exports = {
  detectProjectType
};
