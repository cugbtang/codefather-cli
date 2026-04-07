# codefather-cli

编程导航命令行工具 - 在终端中搜索和浏览 [codefather.cn](https://www.codefather.cn) 的内容。

## 安装

```bash
# 克隆仓库
git clone <repo-url>
cd test-cli

# 安装依赖
npm install

# 构建
npm run build

# 全局安装（可选）
npm link
```

## 使用

### 查看帮助

```bash
node dist/index.js --help
# 或安装后
codefather --help
```

### 搜索内容

```bash
node dist/index.js search Java
node dist/index.js search "前端开发"
node dist/index.js search React
```

### 查看热榜

```bash
node dist/index.js hot
```

### 查看版本

```bash
node dist/index.js --version
```

## 开发

```bash
# 开发模式（使用 tsx 直接运行）
npm run dev search Java
npm run dev hot

# 构建
npm run build
```

## 命令一览

| 命令 | 说明 |
|------|------|
| `search <关键词>` | 搜索编程导航内容 |
| `hot` | 查看热榜 TOP20 |
| `--help, -h` | 显示帮助信息 |
| `--version, -v` | 显示版本号 |

## 注意事项

- 搜索功能由于目标网站使用客户端渲染，可能无法获取完整结果
- 热榜功能可正常获取服务端渲染的数据

## License

ISC
