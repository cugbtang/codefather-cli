import axios from 'axios';

const BASE_URL = 'https://www.codefather.cn';

export interface SearchResult {
  title: string;
  author: string;
  likeCount: number;
}

export interface HotItem {
  title: string;
  author: string;
  hot: number;
}

export async function search(keyword: string): Promise<SearchResult[]> {
  const response = await axios.get(`${BASE_URL}/search/all`, {
    params: { searchText: keyword },
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  });

  const html = response.data;
  return parseSearchResults(html);
}

function parseSearchResults(html: string): SearchResult[] {
  const results: SearchResult[] = [];
  
  // 尝试从 Next.js 数据中提取
  // Next.js 会将数据序列化在 script 标签中
  const scriptRegex = /self\.__next_f\.push\(\[1,\[?"([^"]+)"\]\)/g;
  let match;
  
  // 匹配帖子链接区域
  const postRegex = /<a[^>]*href="\/post\/\d+"[^>]*target="_blank"[^>]*>([\s\S]*?)<\/a>/gi;
  
  while ((match = postRegex.exec(html)) !== null) {
    const itemHtml = match[1];
    
    // 提取标题 - line-clamp-1 class
    const titleMatch = /<div[^>]*class="[^"]*line-clamp-1[^"]*"[^>]*>([^<]+)<\/div>/i.exec(itemHtml);
    if (!titleMatch) continue;
    
    const title = titleMatch[1].trim();
    if (!title || title.length < 2) continue;
    
    // 提取作者 - user-name class
    let author = '';
    const authorMatch = /<div[^>]*class="[^"]*user-name[^"]*"[^>]*>([^<]+)<\/div>/i.exec(itemHtml);
    if (authorMatch) {
      author = authorMatch[1].trim();
    }
    
    // 提取点赞数 - 数字后跟 "点赞"
    let likeCount = 0;
    const likeMatch = />(\d+)<!--\s*-->点赞</i.exec(itemHtml);
    if (likeMatch) {
      likeCount = parseInt(likeMatch[1], 10);
    }
    
    // 避免重复
    if (results.some(r => r.title === title)) continue;
    
    results.push({ title, author, likeCount });
  }

  return results;
}

export async function getHot(): Promise<HotItem[]> {
  const response = await axios.get(`${BASE_URL}/hot/all_hot`, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  });

  const html = response.data;
  return parseHotItems(html);
}

function parseHotItems(html: string): HotItem[] {
  const results: HotItem[] = [];
  
  // 匹配热榜项 - 每个帖子链接区域
  const itemRegex = /<a[^>]*target="_blank"[^>]*href="\/(post|essay)\/\d+"[^>]*>\s*<div[^>]*class="[^"]*flex items-center justify-between[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/a>/gi;
  
  let match;
  while ((match = itemRegex.exec(html)) !== null && results.length < 20) {
    const itemHtml = match[2];
    
    // 提取标题 - line-clamp-1 font-medium class
    const titleMatch = /<div[^>]*class="[^"]*line-clamp-1 font-medium[^"]*"[^>]*>([^<]+)<\/div>/i.exec(itemHtml);
    if (!titleMatch) continue;
    
    const title = titleMatch[1].trim();
    if (!title || title.length < 2) continue;
    
    // 避免重复
    if (results.some(r => r.title === title)) continue;
    
    // 提取作者 - user-name class
    let author = '';
    // 匹配 <div class="user-name text-black" style="font-size:12px">作者名</div>
    const authorMatches = itemHtml.match(/<div[^>]*class="[^"]*user-name[^"]*"[^>]*>([^<]+)<\/div>/gi);
    if (authorMatches && authorMatches.length > 0) {
      const authorMatch = />([^<]+)<\/div>$/i.exec(authorMatches[0]);
      if (authorMatch) {
        author = authorMatch[1].trim();
      }
    }
    
    // 提取热度
    let hot = 0;
    // 匹配 <strong class="text-lg text-gray-900">420</strong>
    const hotMatches = itemHtml.match(/<strong[^>]*class="[^"]*text-lg text-gray-900[^"]*"[^>]*>(\d+)<\/strong>/gi);
    if (hotMatches && hotMatches.length > 0) {
      const hotMatch = />(\d+)<\/strong>$/i.exec(hotMatches[0]);
      if (hotMatch) {
        hot = parseInt(hotMatch[1], 10);
      }
    }
    
    results.push({ title, author, hot });
  }

  return results.slice(0, 20);
}
