/**
 * SearchDiscoveryPage — 搜索发现页
 * Phase D: Composes Quark Search + SearchCard matching Figma node 329:611 exactly
 * Layout: page(375) → page-inner(pad 20/12, gap 16) → search(351×46) → cards(gap 8) → spacer(20)
 */

import React from 'react';
import { Search } from '../components/Search';
import { SearchCard } from '../components/SearchCard';

const cards = [
  {
    title: '搜索词',
    titleSuffix: '行业名称',
    tagText: '标签',
    summary: '正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要',
    source: '夸克 · 1小时',
  },
  {
    title: '搜索词',
    titleSuffix: '行业名称',
    tagText: '标签',
    summary: '正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要',
    source: '夸克 · 1小时',
  },
  {
    title: '搜索词',
    titleSuffix: '行业名称',
    tagText: '标签',
    summary: '正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要正文摘要正文摘要正正文摘要',
    source: '夸克 · 1小时',
  },
];

export const SearchDiscoveryPage: React.FC = () => {
  return (
    <div style={{
      width: 375,
      backgroundColor: '#FFFFFF',
      fontFamily: 'PingFang SC, -apple-system, sans-serif',
    }}>
      {/* Page inner — padding 20px 12px, gap 16px between children */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: '20px 12px',
        width: '100%',
      }}>
        {/* Search — 351×46, gray bg, radius 8px */}
        <Search placeholder="输入提示" />

        {/* Card list — gap 8px between cards */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          width: '100%',
        }}>
          {cards.map((card, i) => (
            <SearchCard
              key={i}
              title={card.title}
              titleSuffix={card.titleSuffix}
              tagText={card.tagText}
              summary={card.summary}
              source={card.source}
            />
          ))}
        </div>
      </div>

      {/* Bottom Spacer — 375×20 */}
      <div style={{ width: 375, height: 20 }} />
    </div>
  );
};

export default SearchDiscoveryPage;
