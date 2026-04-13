'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { keywordDetails } from '@/data/keywords';

// 项目数据类型
interface Project {
  id: number;
  year: number;
  competitionType: string;
  track: string;
  projectName: string;
  school: string;
  awardLevel: string;
  keywords: string[];
  techFields: string[];
  description: string;
  innovation: string;
  sourceUrl: string;
}

export default function ProjectsPage() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    year: '',
    competitionType: '',
    track: '',
    keyword: '',
    awardLevel: '',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 20;

  // 加载数据
  useEffect(() => {
    fetch('/data/projects.json')
      .then(res => res.json())
      .then((data: Project[]) => {
        setAllProjects(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load projects:', err);
        setLoading(false);
      });
  }, []);

  // Get unique values for filters
  const years = useMemo(() => 
    [...new Set(allProjects.map(p => p.year))].sort((a, b) => b - a),
    [allProjects]
  );
  
  const tracks = useMemo(() => 
    [...new Set(allProjects.map(p => p.track))].sort(),
    [allProjects]
  );

  const keywords = useMemo(() => {
    const allKeywords = allProjects.flatMap(p => p.keywords);
    const counts = allKeywords.reduce((acc, kw) => {
      acc[kw] = (acc[kw] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([kw]) => kw);
  }, [allProjects]);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return allProjects.filter(project => {
      if (filters.year && project.year !== parseInt(filters.year)) return false;
      if (filters.competitionType && project.competitionType !== filters.competitionType) return false;
      if (filters.track && project.track !== filters.track) return false;
      if (filters.awardLevel && project.awardLevel !== filters.awardLevel) return false;
      if (filters.keyword && !project.keywords.includes(filters.keyword)) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          project.projectName.toLowerCase().includes(query) ||
          project.school.toLowerCase().includes(query) ||
          project.keywords.some(k => k.toLowerCase().includes(query))
        );
      }
      return true;
    });
  }, [allProjects, filters, searchQuery]);

  // 分页
  const totalPages = Math.ceil(filteredProjects.length / PAGE_SIZE);
  const pagedProjects = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredProjects.slice(start, start + PAGE_SIZE);
  }, [filteredProjects, currentPage]);

  const clearFilters = () => {
    setFilters({
      year: '',
      competitionType: '',
      track: '',
      keyword: '',
      awardLevel: '',
    });
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">获奖项目库</h1>
          <p className="text-gray-600">
            浏览历年获奖项目，学习优秀案例，寻找选题灵感
            {!loading && (
              <span className="ml-2 text-blue-600 font-medium">
                · 收录 {allProjects.length} 个真实获奖项目（2019-2025年）
              </span>
            )}
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                placeholder="搜索项目名称、学校或关键词..."
                className="w-full px-4 py-3 pl-10 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Filter Grid */}
          <div className="flex flex-wrap gap-3">
            <select
              value={filters.year}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
            >
              <option value="">全部年份</option>
              {years.map(year => (
                <option key={year} value={year}>{year}年</option>
              ))}
            </select>

            <select
              value={filters.competitionType}
              onChange={(e) => handleFilterChange('competitionType', e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
            >
              <option value="">全部类型</option>
              <option value="大挑">大挑（课外学术科技作品竞赛）</option>
              <option value="小挑">小挑（创业计划竞赛）</option>
            </select>

            <select
              value={filters.awardLevel}
              onChange={(e) => handleFilterChange('awardLevel', e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
            >
              <option value="">全部奖项</option>
              <option value="特等奖">特等奖</option>
              <option value="一等奖">一等奖</option>
              <option value="国金">国金（小挑）</option>
            </select>

            <select
              value={filters.track}
              onChange={(e) => handleFilterChange('track', e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
            >
              <option value="">全部赛道</option>
              {tracks.map(track => (
                <option key={track} value={track}>{track}</option>
              ))}
            </select>

            <select
              value={filters.keyword}
              onChange={(e) => handleFilterChange('keyword', e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
            >
              <option value="">全部关键词</option>
              {keywords.map(kw => (
                <option key={kw} value={kw}>{kw}</option>
              ))}
            </select>

            {(filters.year || filters.competitionType || filters.track || filters.keyword || filters.awardLevel || searchQuery) && (
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-gray-500 hover:text-gray-700 text-sm"
              >
                清除筛选
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Count */}
      <section className="py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <p className="text-gray-500 text-sm">正在加载项目数据...</p>
          ) : (
            <p className="text-gray-600 text-sm">
              共找到 <span className="font-bold text-gray-900">{filteredProjects.length}</span> 个项目
              {totalPages > 1 && (
                <span className="ml-2 text-gray-400">（第 {currentPage}/{totalPages} 页，每页 {PAGE_SIZE} 条）</span>
              )}
            </p>
          )}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
                  <div className="h-16 bg-gray-200 rounded mb-4"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pagedProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>

              {filteredProjects.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">🔍</div>
                  <p className="text-gray-500">没有找到匹配的项目</p>
                  <button
                    onClick={clearFilters}
                    className="mt-4 text-blue-600 hover:text-blue-700"
                  >
                    清除筛选条件
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-8">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-sm disabled:opacity-40 hover:bg-gray-50"
                  >
                    上一页
                  </button>
                  
                  {/* Page numbers */}
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let page;
                    if (totalPages <= 5) {
                      page = i + 1;
                    } else if (currentPage <= 3) {
                      page = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      page = totalPages - 4 + i;
                    } else {
                      page = currentPage - 2 + i;
                    }
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-4 py-2 rounded-lg text-sm ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'border border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-sm disabled:opacity-40 hover:bg-gray-50"
                  >
                    下一页
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  const awardColor = {
    '特等奖': 'bg-red-100 text-red-700',
    '一等奖': 'bg-orange-100 text-orange-700',
    '国金': 'bg-yellow-100 text-yellow-700',
    '国银': 'bg-gray-100 text-gray-600',
    '国铜': 'bg-amber-100 text-amber-700',
  }[project.awardLevel] || 'bg-green-100 text-green-700';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden card-hover">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${awardColor}`}>
              {project.awardLevel}
            </span>
            <span className="text-gray-400 text-sm">{project.year}年</span>
            <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700">
              {project.competitionType}
            </span>
          </div>
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1"
            >
              官网
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg text-gray-900 mb-2 leading-snug">
          {project.projectName}
        </h3>

        {/* School & Track */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3 flex-wrap">
          <span>🏫 {project.school}</span>
          <span className="text-gray-300">|</span>
          <span>📁 {project.track}</span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Keywords - 可点击跳转 */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.keywords.map((kw, i) => {
            const hasDetail = keywordDetails.some(k => k.keyword === kw);
            return hasDetail ? (
              <Link
                key={i}
                href={`/keywords/${encodeURIComponent(kw)}`}
                className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
              >
                {kw}
              </Link>
            ) : (
              <span key={i} className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600">
                {kw}
              </span>
            );
          })}
        </div>

        {/* Expand Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          {expanded ? '收起详情 ▲' : '查看详情 ▼'}
        </button>

        {/* Expanded Content */}
        {expanded && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="mb-4">
              <div className="text-sm font-medium text-gray-700 mb-1">创新点</div>
              <p className="text-gray-600 text-sm">{project.innovation}</p>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-700 mb-1">技术领域</div>
              <div className="flex flex-wrap gap-2">
                {project.techFields.map((field, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded-full bg-orange-50 text-orange-600">
                    {field}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
