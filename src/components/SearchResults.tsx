import React from 'react';
import { Box, Text } from 'ink';
import { SearchResult } from '../api';

interface SearchResultsProps {
  results: SearchResult[];
  keyword: string;
}

const SearchResults: React.FC<SearchResultsProps> = ({ results, keyword }) => {
  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">
          搜索关键词: {keyword}
        </Text>
      </Box>
      
      {results.length === 0 ? (
        <Box flexDirection="column">
          <Text color="yellow">未找到相关结果</Text>
          <Text dimColor>
            提示: 搜索功能需要浏览器环境加载数据。
          </Text>
          <Text dimColor>
            请访问 https://www.codefather.cn/search/all?searchText={keyword} 查看搜索结果
          </Text>
        </Box>
      ) : (
        <>
          <Box marginBottom={1}>
            <Text bold color="green">
              找到 {results.length} 条结果:
            </Text>
          </Box>
          
          {results.map((item, index) => (
            <Box key={index} flexDirection="column" marginBottom={1}>
              <Box>
                <Text color="blue" bold>
                  [{index + 1}]
                </Text>
                <Text> </Text>
                <Text bold>{item.title}</Text>
              </Box>
              <Box paddingLeft={4}>
                <Text dimColor>作者: {item.author || '未知'}</Text>
                <Text> | </Text>
                <Text color="red">👍 {item.likeCount}</Text>
              </Box>
            </Box>
          ))}
        </>
      )}
    </Box>
  );
};

export default SearchResults;
