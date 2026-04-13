'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { policies } from '@/data/competitions';
import { keywordDetails } from '@/data/keywords';

export default function PoliciesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPolicy, setExpandedPolicy] = useState<number | null>(null);

  const categories = useMemo(() => 
    [...new Set(policies.map(p => p.category))],
    []
  );

  const filteredPolicies = useMemo(() => {
    return policies.filter(policy => {
      if (selectedCategory && policy.category !== selectedCategory) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          policy.title.toLowerCase().includes(query) ||
          policy.summary.toLowerCase().includes(query) ||
          policy.keywords.some(k => k.toLowerCase().includes(query))
        );
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  // Get all keywords from policies
  const allKeywords = useMemo(() => {
    const keywords = policies.flatMap(p => p.keywords);
    const counts: Record<string, number> = {};
    keywords.forEach(k => {
      counts[k] = (counts[k] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">政策热点</h1>
          <p className="text-gray-600">了解国家政策导向，把握选题方向与社会热点</p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索政策文件..."
                className="w-full px-4 py-2 pl-10 rounded-lg border border-gray-200 focus:border-blue-500 outline-none"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 outline-none"
            >
              <option value="">全部分类</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            {filteredPolicies.map((policy) => (
              <div 
                key={policy.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div 
                  className="p-6 cursor-pointer"
                  onClick={() => setExpandedPolicy(expandedPolicy === policy.id ? null : policy.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="tag tag-purple">{policy.category}</span>
                      <span className="text-gray-400 text-sm">{policy.publishDate}</span>
                    </div>
                    <span className="text-gray-400">
                      {expandedPolicy === policy.id ? '−' : '+'}
                    </span>
                  </div>
                  
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {policy.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-3">
                    {policy.summary}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>来源：{policy.source}</span>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedPolicy === policy.id && (
                  <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                    {/* 详细解读 */}
                    {policy.detailedInterpretation && (
                      <div className="mb-4">
                        <div className="text-sm font-medium text-gray-700 mb-2">📋 政策解读</div>
                        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg text-sm text-gray-600 leading-relaxed">
                          {policy.detailedInterpretation}
                        </div>
                      </div>
                    )}

                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-700 mb-2">关键词</div>
                      <div className="flex flex-wrap gap-2">
                        {policy.keywords.map((kw, i) => {
                          const hasDetail = keywordDetails.some(k => k.keyword === kw);
                          return hasDetail ? (
                            <Link
                              key={i}
                              href={`/keywords/${encodeURIComponent(kw)}`}
                              className="tag tag-primary hover:bg-blue-200 transition-colors"
                            >
                              {kw}
                            </Link>
                          ) : (
                            <span key={i} className="tag tag-primary">
                              {kw}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-700 mb-2">相关赛道</div>
                      <div className="flex flex-wrap gap-2">
                        {policy.relevantTracks.map((track, i) => (
                          <span key={i} className="tag tag-success">
                            {track}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-700 mb-2">热点选题方向</div>
                      <div className="grid grid-cols-2 gap-2">
                        {policy.hotTopics.map((topic, i) => {
                          const hasDetail = keywordDetails.some(k => k.keyword === topic);
                          return hasDetail ? (
                            <Link
                              key={i}
                              href={`/keywords/${encodeURIComponent(topic)}`}
                              className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                            >
                              <span className="text-green-500">💡</span>
                              {topic}
                            </Link>
                          ) : (
                            <div 
                              key={i} 
                              className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg text-sm text-gray-700"
                            >
                              <span className="text-green-500">💡</span>
                              {topic}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 来源链接 */}
                    {policy.sourceUrl && (
                      <div className="pt-4 border-t border-gray-100">
                        <a
                          href={policy.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          <span>🔗 查看政策原文</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {filteredPolicies.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl">
                <div className="text-gray-400 text-6xl mb-4">📄</div>
                <p className="text-gray-500">没有找到匹配的政策文件</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Hot Keywords */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">政策关键词</h2>
              <div className="flex flex-wrap gap-2">
                {allKeywords.map(([keyword, count], index) => {
                  const hasDetail = keywordDetails.some(k => k.keyword === keyword);
                  return hasDetail ? (
                    <Link
                      key={index}
                      href={`/keywords/${encodeURIComponent(keyword)}`}
                      className="tag tag-primary hover:bg-blue-200 transition-colors"
                    >
                      {keyword}
                      <span className="ml-1 text-blue-400 text-xs">{count}</span>
                    </Link>
                  ) : (
                    <span 
                      key={index}
                      className="tag tag-primary cursor-pointer hover:bg-blue-100"
                      onClick={() => setSearchQuery(keyword)}
                    >
                      {keyword}
                      <span className="ml-1 text-blue-400 text-xs">{count}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Category Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">分类概览</h2>
              <div className="space-y-3">
                {categories.map((cat, index) => {
                  const count = policies.filter(p => p.category === cat).length;
                  const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500'];
                  return (
                    <div 
                      key={cat}
                      className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-all"
                      onClick={() => setSelectedCategory(cat)}
                    >
                      <div className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`}></div>
                      <div className="flex-1 text-gray-700">{cat}</div>
                      <div className="text-gray-500 text-sm">{count} 项</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">选题建议</h2>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  选择与政策热点契合的选题，更容易获得评委认可
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  关注国家战略方向：AI+、低空经济、新型储能、深海科技等新兴产业
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  关注民生热点：银发经济、心理健康、生育友好、普惠托育等
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  结合政策要求，突出项目的社会价值与可落地性
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  参考相关赛道的热点选题方向，与政策导向深度结合
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
