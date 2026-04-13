'use client';

import { beijingUniversitiesProjects } from '@/data/competitions';
import Link from 'next/link';
import { useState } from 'react';

export default function UniversitiesProjectsPage() {
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedAward, setSelectedAward] = useState<string | null>(null);

  const projects = beijingUniversitiesProjects.projects;
  const schools = Array.from(new Set(projects.map(p => p.school)));
  const years = Array.from(new Set(projects.map(p => p.year))).sort((a, b) => b - a);
  const awards = Array.from(new Set(projects.map(p => p.awardLevel)));

  const filteredProjects = projects.filter(p => {
    if (selectedSchool && p.school !== selectedSchool) return false;
    if (selectedYear && p.year !== selectedYear) return false;
    if (selectedAward && p.awardLevel !== selectedAward) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-12">
      {/* 页面头部 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
            高校获奖项目库
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            展示北京高校在挑战杯竞赛中的获奖项目
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 筛选条件 */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">筛选条件</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 学校筛选 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">学校</label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <button
                  onClick={() => setSelectedSchool(null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedSchool === null
                      ? 'bg-blue-100 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  全部学校
                </button>
                {schools.map(school => (
                  <button
                    key={school}
                    onClick={() => setSelectedSchool(school)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      selectedSchool === school
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {school}
                  </button>
                ))}
              </div>
            </div>

            {/* 年份筛选 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">年份</label>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedYear(null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedYear === null
                      ? 'bg-blue-100 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  全部年份
                </button>
                {years.map(year => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      selectedYear === year
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {year}年
                  </button>
                ))}
              </div>
            </div>

            {/* 奖项筛选 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">奖项</label>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedAward(null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedAward === null
                      ? 'bg-blue-100 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  全部奖项
                </button>
                {awards.map(award => (
                  <button
                    key={award}
                    onClick={() => setSelectedAward(award)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      selectedAward === award
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {award}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 项目列表 */}
        <div className="space-y-4">
          {filteredProjects.length > 0 ? (
            filteredProjects.map(project => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden border border-gray-100 hover:border-purple-200"
              >
                <div className="p-6">
                  {/* 头部信息 */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                          {project.awardLevel}
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {project.year}年
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {project.projectName}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {project.school} · {project.track}
                      </p>
                    </div>
                  </div>

                  {/* 项目描述 */}
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* 创新亮点 */}
                  <div className="mb-4 p-3 bg-purple-50 rounded-lg border border-purple-100">
                    <p className="text-sm">
                      <span className="font-semibold text-purple-700">创新亮点：</span>
                      <span className="text-gray-700 ml-2">{project.innovation}</span>
                    </p>
                  </div>

                  {/* 关键词 */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">关键词</p>
                    <div className="flex flex-wrap gap-2">
                      {project.keywords.map(keyword => (
                        <span
                          key={keyword}
                          className="inline-block px-3 py-1 text-xs bg-indigo-100 text-indigo-700 rounded-full font-medium hover:bg-indigo-200 transition-colors"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 数据来源 */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-3 sm:mb-0">
                      {project.dataSource} · 更新于{project.lastUpdated}
                    </p>
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium text-sm hover:bg-blue-100 transition-colors"
                      >
                        查看来源 →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl p-12 text-center">
              <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-600 font-medium">暂无符合条件的项目</p>
            </div>
          )}
        </div>

        {/* 统计信息 */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">数据统计</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">总项目数</p>
              <p className="text-2xl font-bold text-blue-600">{projects.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">涉及高校</p>
              <p className="text-2xl font-bold text-purple-600">{schools.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">年份跨度</p>
              <p className="text-2xl font-bold text-indigo-600">
                {Math.max(...years)}-{Math.min(...years)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">获奖等级</p>
              <p className="text-2xl font-bold text-green-600">{awards.length}种</p>
            </div>
          </div>
        </div>

        {/* 返回导航 */}
        <div className="mt-8 flex gap-4 justify-center">
          <Link
            href="/universities"
            className="inline-block px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-all"
          >
            ← 返回高校列表
          </Link>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
          >
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}
