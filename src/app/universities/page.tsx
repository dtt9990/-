'use client';

import { beijingUniversitiesProjects } from '@/data/competitions';
import Link from 'next/link';
import { useState } from 'react';

export default function UniversitiesPage() {
  const [selectedField, setSelectedField] = useState<string | null>(null);
  
  const allFields = Array.from(
    new Set(
      beijingUniversitiesProjects.universities.flatMap(u => u.specialtiesFields)
    )
  );

  const filteredUniversities = selectedField
    ? beijingUniversitiesProjects.universities.filter(u =>
        u.specialtiesFields.includes(selectedField)
      )
    : beijingUniversitiesProjects.universities;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-12">
      {/* 页面头部 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
            北京市高校
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            汇聚北京高校挑战杯获奖项目信息，展示创新创意的摇篮
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 领域筛选 */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">按研究领域筛选</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedField(null)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedField === null
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部
            </button>
            {allFields.map(field => (
              <button
                key={field}
                onClick={() => setSelectedField(field)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  selectedField === field
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {field}
              </button>
            ))}
          </div>
        </div>

        {/* 高校卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUniversities.map(university => (
            <div
              key={university.id}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-purple-200"
            >
              {/* 卡片顶部渐变条 */}
              <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>

              <div className="p-6">
                {/* 高校名称 */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {university.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">({university.shortName})</p>

                {/* 描述 */}
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {university.description}
                </p>

                {/* 获奖项目数 */}
                <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700">
                    获奖项目数：
                    <span className="text-lg text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 ml-2">
                      {university.awardWinningProjects}
                    </span>
                  </p>
                </div>

                {/* 研究领域标签 */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">研究领域</p>
                  <div className="flex flex-wrap gap-2">
                    {university.specialtiesFields.map(field => (
                      <span
                        key={field}
                        className="inline-block px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full font-medium hover:bg-blue-200 transition-colors cursor-pointer"
                        onClick={() => setSelectedField(field)}
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 更新时间 */}
                <p className="text-xs text-gray-400 mb-4">
                  最后更新：{university.lastUpdateYear}年
                </p>

                {/* 链接按钮 */}
                <div className="flex gap-2 flex-wrap">
                  {university.websiteUrl && (
                    <a
                      href={university.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium text-sm hover:bg-blue-100 transition-colors text-center"
                    >
                      官网
                    </a>
                  )}
                  {university.studentWorkUrl && (
                    <a
                      href={university.studentWorkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg font-medium text-sm hover:bg-purple-100 transition-colors text-center"
                    >
                      学工
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 统计信息 */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">数据统计</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">覆盖高校数</p>
              <p className="text-2xl font-bold text-blue-600">
                {beijingUniversitiesProjects.universities.length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">总获奖项目数</p>
              <p className="text-2xl font-bold text-purple-600">
                {beijingUniversitiesProjects.universities.reduce((sum, u) => sum + u.awardWinningProjects, 0)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">研究领域</p>
              <p className="text-2xl font-bold text-indigo-600">{allFields.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">数据覆盖年份</p>
              <p className="text-2xl font-bold text-green-600">2024-2025</p>
            </div>
          </div>
        </div>

        {/* 项目库链接 */}
        <div className="mt-12 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200">
          <h2 className="text-lg font-bold text-gray-900 mb-4">浏览获奖项目</h2>
          <p className="text-gray-600 mb-4">查看北京高校在挑战杯中的具体获奖项目详情</p>
          <Link
            href="/universities/projects"
            className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
          >
            查看项目库 →
          </Link>
        </div>

        {/* 返回导航 */}
        <div className="mt-8 flex gap-4 justify-center">
          <Link
            href="/universities/projects"
            className="inline-block px-6 py-3 bg-purple-100 text-purple-600 rounded-lg font-medium hover:bg-purple-200 transition-all"
          >
            项目库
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
