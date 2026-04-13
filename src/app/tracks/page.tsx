'use client';

import { useState } from 'react';
import { tracks, competitions } from '@/data/competitions';

export default function TracksPage() {
  const [selectedType, setSelectedType] = useState<'大挑' | '小挑'>('小挑');
  
  const currentTrack = tracks.find(t => t.competitionType === selectedType);
  const timeline = competitions.timeline[selectedType];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">赛道中心</h1>
          <p className="text-gray-600">了解挑战杯各赛道要求，选择适合你的参赛方向</p>
        </div>
      </section>

      {/* Competition Type Toggle */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 py-4">
            <button
              onClick={() => setSelectedType('大挑')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedType === '大挑'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              大挑 · 课外学术科技作品竞赛
            </button>
            <button
              onClick={() => setSelectedType('小挑')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedType === '小挑'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              小挑 · 创业计划竞赛
            </button>
          </div>
        </div>
      </section>

      {/* Timeline Info */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">赛事时间线</h2>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-gray-600">举办年份：{timeline.oddYear ? '奇数年' : '偶数年'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-600">校赛：每年3-4月</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-gray-600">省赛：每年5-6月</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-gray-600">国赛：每年10-11月</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">赛道分类</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentTrack?.categories.map((category) => (
              <CategoryCard key={category.id} category={category} competitionType={selectedType} />
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">选题建议</h2>
            <div className="space-y-4">
              <TipItem 
                title="结合专业优势"
                description="选择与你专业背景相关的赛道，发挥专业特长"
              />
              <TipItem 
                title="关注政策热点"
                description="结合国家政策导向，如乡村振兴、碳中和等热点话题"
              />
              <TipItem 
                title="注重落地可行性"
                description="项目要有明确的技术路线和实施方案，避免空谈"
              />
              <TipItem 
                title="突出创新点"
                description="无论是技术创新还是模式创新，都要有明确的差异化亮点"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ category, competitionType }: { 
  category: typeof tracks[0]['categories'][0]; 
  competitionType: '大挑' | '小挑';
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden card-hover">
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-lg text-gray-900">{category.name}</h3>
          <span className="text-gray-400">
            {expanded ? '−' : '+'}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4">{category.description}</p>
        
        {/* Keywords */}
        <div className="flex flex-wrap gap-1 mb-4">
          {category.keywords.slice(0, 4).map((kw, i) => (
            <span key={i} className="tag tag-primary text-xs">
              {kw}
            </span>
          ))}
          {category.keywords.length > 4 && (
            <span className="tag tag-primary text-xs">+{category.keywords.length - 4}</span>
          )}
        </div>

        {/* Hot Topics for 小挑 */}
        {competitionType === '小挑' && 'hotTopics' in category && category.hotTopics && (
          <div className="border-t border-gray-100 pt-4 mt-4">
            <div className="text-sm text-gray-500 mb-2">热门选题方向：</div>
            <div className="flex flex-wrap gap-1">
              {category.hotTopics.map((topic, i) => (
                <span key={i} className="tag tag-success text-xs">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expanded Requirements */}
      {expanded && (
        <div className="px-6 pb-6 border-t border-gray-100 pt-4">
          <div className="text-sm font-medium text-gray-700 mb-2">参赛要求：</div>
          <ul className="space-y-2">
            {category.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-green-500 mt-0.5">✓</span>
                {req}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function TipItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">
        {title[0]}
      </div>
      <div>
        <div className="font-medium text-gray-900">{title}</div>
        <div className="text-gray-600 text-sm">{description}</div>
      </div>
    </div>
  );
}
