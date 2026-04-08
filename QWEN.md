# QWEN.md - codefather-cli 项目上下文

## 项目概述

**codefather-cli** 是一个命令行工具，用于在终端中搜索和浏览 [codefather.cn](https://www.codefather.cn)（编程导航）的内容。

### 技术栈

- **语言**: TypeScript
- **运行时**: Node.js (ESM 模块)
- **CLI 框架**: Ink (React for CLI) - 使用 React 组件构建终端 UI
- **HTTP 客户端**: Axios
- **构建工具**: tsup (ESM 格式输出)
- **开发工具**: tsx (TypeScript 直接执行)

### 项目结构

```
test-cli/
├── src/
│   ├── index.ts              # CLI 入口，命令解析和路由
│   ├── api.ts                # API 调用和 HTML 解析逻辑
│   └── components/
│       ├── HotList.tsx       # 热榜列表 React 组件
│       └── SearchResults.tsx # 搜索结果 React 组件
├── dist/                     # 构建输出目录
├── package.json              # 项目配置
└── tsconfig.json             # TypeScript 配置
```

## 构建和运行命令

### 开发

```bash
# 安装依赖
npm install

# 开发模式运行（使用 tsx 直接执行 TypeScript）
npm run dev search Java
npm run dev hot

# 构建（输出 ESM 格式到 dist/）
npm run build

# 全局安装（开发时使用）
npm link
codefather search Java
```

### 生产使用

```bash
# 构建
npm run build

# 运行
node dist/index.js search Java
node dist/index.js hot

# 或全局安装后
codefather search Java
codefather hot
```

## CLI 命令

| 命令 | 说明 | 示例 |
|------|------|------|
| `search <关键词>` | 搜索编程导航内容 | `codefather search Java` |
| `hot` | 查看热榜 TOP20 | `codefather hot` |
| `--help, -h` | 显示帮助信息 | `codefather --help` |
| `--version, -v` | 显示版本号 | `codefather --version` |

## 开发约定

### 代码风格

- **TypeScript 严格模式**: 启用 `strict: true`
- **ESM 模块**: 使用 `"type": "module"` 和 `NodeNext` 模块解析
- **React 函数组件**: 使用 `React.FC<Props>` 类型定义组件
- **接口定义**: 在 `api.ts` 中定义数据接口 (`SearchResult`, `HotItem`)
- **错误处理**: 使用 try-catch 并提供用户友好的错误消息

### 组件约定

- 使用 Ink 的 `<Box>` 和 `<Text>` 组件构建终端 UI
- 组件文件使用 PascalCase 命名 (如 `HotList.tsx`)
- Props 接口定义在组件文件顶部

### API 层

- 所有 API 调用集中在 `api.ts`
- 使用 Axios 发起 HTTP 请求
- HTML 解析使用正则表达式提取数据（目标网站为服务端渲染）

## 注意事项

1. **搜索功能限制**: 目标网站使用客户端渲染，搜索结果可能不完整
2. **热榜功能正常**: 热榜页面为服务端渲染，可正常获取数据
3. **构建格式**: 使用 ESM 格式 (`tsup --format esm`)
4. **入口 shebang**: `index.ts` 顶部需要 `#!/usr/bin/env node`

## 相关链接

- 目标网站: https://www.codefather.cn
- Ink 文档: https://github.com/vadimdemedes/ink
