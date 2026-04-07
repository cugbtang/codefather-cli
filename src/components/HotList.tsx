import React from 'react';
import { Box, Text } from 'ink';
import { HotItem } from '../api';

interface HotListProps {
  items: HotItem[];
}

const HotList: React.FC<HotListProps> = ({ items }) => {
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'yellow';
    if (rank === 2) return 'gray';
    if (rank === 3) return 'red';
    return 'white';
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `${rank}`.padStart(2, ' ');
  };

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">
          🔥 编程导航热榜 TOP{Math.min(items.length, 20)}
        </Text>
      </Box>
      
      {items.length === 0 ? (
        <Text color="yellow">暂无热榜数据</Text>
      ) : (
        items.slice(0, 20).map((item, index) => (
          <Box key={index} flexDirection="column" marginBottom={1}>
            <Box>
              <Text color={getRankColor(index + 1)} bold>
                {getRankIcon(index + 1)}
              </Text>
              <Text> </Text>
              <Text bold>{item.title}</Text>
            </Box>
            <Box paddingLeft={6}>
              <Text dimColor>作者: {item.author || '未知'}</Text>
              <Text> | </Text>
              <Text color="magenta">🔥 热度: {item.hot}</Text>
            </Box>
          </Box>
        ))
      )}
    </Box>
  );
};

export default HotList;
