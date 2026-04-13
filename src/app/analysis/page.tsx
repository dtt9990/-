'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { hotKeywords, winningProjects } from '@/data/competitions';
import { keywordDetails } from '@/data/keywords';

export default function AnalysisPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2025);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [hoveredKeyword, setHoveredKeyword] = useState<string | null>(null);

  const years = useMemo(() => 
    [...new Set(hotKeywords.map(k => k.year))].sort((a, b) => b - a),
    []
  );

  // Filter keywords by year and category
  const filteredKeywords = useMemo(() => {
    return hotKeywords.filter(k => {
      if (k.year !== selectedYear) return false;
      if (selectedCategory && k.category !== selectedCategory) return false;
      return true;
    });
  }, [selectedYear, selectedCategory]);

  // Calculate keyword statistics
  const keywordStats = useMemo(() => {
    const maxFreq = Math.max(...filteredKeywords.map(k => k.frequency));
    const minFreq = Math.min(...filteredKeywords.map(k => k.frequency));
    return { maxFreq, minFreq };
  }, [filteredKeywords]);

  // Track statistics
  const trackStats = useMemo(() => {
    const tracks: Record<string, number> = {};
    winningProjects.forEach(p => {
      tracks[p.track] = (tracks[p.track] || 0) + 1;
    });
    return Object.entries(tracks)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, []);

  // Year-over-year trends
  const yearTrends = useMemo(() => {
    const trends: Record<string, Record<number, number>> = {};
    hotKeywords.forEach(k => {
      if (!trends[k.keyword]) {
        trends[k.keyword] = {};
      }
      trends[k.keyword][k.year] = k.frequency;
    });
    
    return Object.entries(trends)
      .filter(([keyword, years]) => Object.keys(years).length >= 2)
      .map(([keyword, years]) => {
        const yearArr = Object.keys(years).map(Number).sort((a, b) => b - a);
        const latest = years[yearArr[0]];
        const previous = years[yearArr[1]];
        const change = latest - previous;
        return { keyword, latest, previous, change, trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable' };
      })
      .sort((a, b) => Math.abs(b.change) - Math.abs(a.change))
      .slice(0, 10);
  }, []);

  const getKeywordStyle = (frequency: number) => {
    const { maxFreq, minFreq } = keywordStats;
    const normalized = (frequency - minFreq) / (maxFreq - minFreq);
    const fontSize = 0.75 + normalized * 1.25; // 12px to 32px
    const opacity = 0.6 + normalized * 0.4;
    return { fontSize: `${fontSize}rem`, opacity };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">热点分析</h1>
          <p className="text-gray-600">可视化展示历年获奖项目热点趋势，洞察选题方向</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm">年份：</span>
              <div className="flex gap-2">
                {years.map(year => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedYear === year
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm">分类：</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
              >
                <option value="">全部分类</option>
                <option value="技术领域">技术领域</option>
                <option value="政策热点">政策热点</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Word Cloud Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">关键词词云</h2>
              
              {/* Word Cloud */}
              <div className="min-h-[300px] flex flex-wrap items-center justify-center gap-3 p-4 bg-gray-50 rounded-lg">
                {filteredKeywords.map((kw, index) => {
                  const style = getKeywordStyle(kw.frequency);
                  const colorClass = kw.category === '技术领域' 
                    ? 'text-blue-600' 
                    : 'text-purple-600';
                  
                  // 检查是否有关键词详情
                  const hasDetail = keywordDetails.some(k => k.keyword === kw.keyword);
                  
                  const content = (
                    <>
                      {kw.keyword}
                      {kw.trend === '上升' && (
                        <span className="text-green-500 text-xs ml-1">↑</span>
                      )}
                    </>
                  );
                  
                  // 如果有关键词详情，则显示为可点击链接
                  if (hasDetail) {
                    return (
                      <Link
                        key={index}
                        href={`/keywords/${encodeURIComponent(kw.keyword)}`}
                        className={`cursor-pointer transition-all hover:scale-110 hover:underline ${colorClass}`}
                        style={style}
                        onMouseEnter={() => setHoveredKeyword(kw.keyword)}
                        onMouseLeave={() => setHoveredKeyword(null)}
                      >
                        {content}
                      </Link>
                    );
                  }
                  
                  return (
                    <span
                      key={index}
                      className={`cursor-pointer transition-all hover:scale-110 ${colorClass}`}
                      style={style}
                      onMouseEnter={() => setHoveredKeyword(kw.keyword)}
                      onMouseLeave={() => setHoveredKeyword(null)}
                    >
                      {content}
                    </span>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <span>技术领域</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-600"></div>
                  <span>政策热点</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">↑</span>
                  <span>上升趋势</span>
                </div>
              </div>

              {/* Hover Info */}
              {hoveredKeyword && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  {(() => {
                    const kw = filteredKeywords.find(k => k.keyword === hoveredKeyword);
                    return kw ? (
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-bold text-gray-900">{kw.keyword}</span>
                          <span className="ml-2 text-gray-500">{kw.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold gradient-text">{kw.frequency}</div>
                          <div className="text-sm text-gray-500">出现次数</div>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}
            </div>

            {/* Trend Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">年度趋势变化</h2>
              <div className="space-y-3">
                {yearTrends.map((trend, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-24 text-sm text-gray-600 truncate">{trend.keyword}</div>
                    <div className="flex-1 flex items-center gap-2">
                      <div className="text-xs text-gray-400 w-8">{trend.previous}</div>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${trend.trend === 'up' ? 'bg-green-500' : 'bg-red-400'}`}
                          style={{ width: `${(trend.latest / 200) * 100}%` }}
                        ></div>
                      </div>
                      <div className="text-xs font-medium w-8">
                        <span className={trend.trend === 'up' ? 'text-green-600' : trend.trend === 'down' ? 'text-red-600' : 'text-gray-600'}>
                          {trend.change > 0 ? '+' : ''}{trend.change}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Track Distribution */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">赛道分布</h2>
              <div className="space-y-3">
                {trackStats.map(([track, count], index) => (
                  <div key={track} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{
                      backgroundColor: ['#2563eb', '#7c3aed', '#059669', '#d97706', '#db2777'][index]
                    }}></div>
                    <div className="flex-1 text-sm text-gray-600 truncate">{track}</div>
                    <div className="font-bold text-gray-900">{count}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">数据概览</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">获奖项目总数</span>
                  <span className="font-bold text-xl gradient-text">{winningProjects.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">关键词总数</span>
                  <span className="font-bold text-xl gradient-text">{filteredKeywords.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">最热关键词</span>
                  <span className="font-bold text-blue-600">{filteredKeywords[0]?.keyword || '-'}</span>
                </div>
              </div>
            </div>

            {/* Top Keywords List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">热度排行</h2>
              <div className="space-y-2">
                {filteredKeywords.slice(0, 10).map((kw, index) => {
                  const hasDetail = keywordDetails.some(k => k.keyword === kw.keyword);
                  
                  return (
                    <div key={index} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        index < 3 ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {index + 1}
                      </span>
                      {hasDetail ? (
                        <Link 
                          href={`/keywords/${encodeURIComponent(kw.keyword)}`}
                          className="flex-1 text-gray-700 hover:text-blue-600 hover:underline"
                        >
                          {kw.keyword}
                        </Link>
                      ) : (
                        <span className="flex-1 text-gray-700">{kw.keyword}</span>
                      )}
                      <span className="text-gray-500 text-sm">{kw.frequency}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
