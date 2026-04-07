#!/usr/bin/env node

import React from 'react';
import { render } from 'ink';
import { search, getHot } from './api';
import SearchResults from './components/SearchResults';
import HotList from './components/HotList';

const VERSION = '1.0.0';

const HELP_TEXT = `
codefather-cli - 编程导航命令行工具 v${VERSION}

用法:
  codefather search <关键词>    搜索编程导航内容
  codefather hot               查看编程导航热榜 TOP20

选项:
  --help, -h                   显示帮助信息
  --version, -v                显示版本号

示例:
  codefather search Java       搜索 Java 相关内容
  codefather hot               查看当前热榜

更多信息请访问: https://www.codefather.cn
`;

function showHelp() {
  console.log(HELP_TEXT);
  process.exit(0);
}

function showVersion() {
  console.log(`codefather-cli v${VERSION}`);
  process.exit(0);
}

async function runSearch(keyword: string) {
  if (!keyword || keyword.startsWith('-')) {
    console.error('错误: 请提供搜索关键词');
    console.log('用法: codefather search <关键词>');
    process.exit(1);
  }

  console.log(`正在搜索 "${keyword}"...`);

  try {
    const results = await search(keyword);
    const { waitUntilExit } = render(React.createElement(SearchResults, { results, keyword }));
    await waitUntilExit();
    process.exit(0);
  } catch (error: any) {
    console.error('搜索失败:', error.message || '未知错误');
    process.exit(1);
  }
}

async function runHot() {
  console.log('正在获取热榜数据...');

  try {
    const items = await getHot();
    const { waitUntilExit } = render(React.createElement(HotList, { items }));
    await waitUntilExit();
    process.exit(0);
  } catch (error: any) {
    console.error('获取热榜失败:', error.message || '未知错误');
    process.exit(1);
  }
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    showHelp();
  }

  const command = args[0];

  // 处理全局选项
  if (command === '--help' || command === '-h') {
    showHelp();
  }

  if (command === '--version' || command === '-v') {
    showVersion();
  }

  // 处理命令
  switch (command) {
    case 'search':
      const keyword = args[1];
      if (!keyword || keyword.startsWith('-')) {
        if (args[1] === '--help' || args[1] === '-h') {
          console.log(`
用法: codefather search <关键词>

搜索编程导航内容，显示标题、作者和点赞数。

示例:
  codefather search Java
  codefather search "前端开发"
`);
          process.exit(0);
        }
        console.error('错误: 请提供搜索关键词');
        console.log('用法: codefather search <关键词>');
        process.exit(1);
      }
      runSearch(keyword);
      break;

    case 'hot':
      if (args[1] === '--help' || args[1] === '-h') {
        console.log(`
用法: codefather hot

查看编程导航热榜 TOP20，包括排名、标题、作者和热度。
`);
        process.exit(0);
      }
      runHot();
      break;

    case 'help':
      showHelp();
      break;

    default:
      console.error(`错误: 未知命令 "${command}"`);
      console.log('使用 --help 查看可用命令');
      process.exit(1);
  }
}

main();
