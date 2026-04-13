"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getKeywordDetail, keywordDetails } from "@/data/keywords";
import { winningProjects, policies } from "@/data/competitions";

export default function KeywordDetailPage() {
  const params = useParams();
  const router = useRouter();
  const keyword = decodeURIComponent(params.keyword as string);
  
  const detail = getKeywordDetail(keyword);
  
  if (!detail) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">未找到关键词详情</h1>
            <p className="text-gray-600 mb-6">关键词 "{keyword}" 暂无详细信息</p>
            <Link href="/analysis" className="text-blue-600 hover:underline">
              返回热点分析页面
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 获取相关项目详情
  const relatedProjectDetails = detail.relatedProjects.map(rp => {
    const fullProject = winningProjects.find(p => p.projectName === rp.projectName);
    return { ...rp, ...fullProject };
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* 面包屑导航 */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <button onClick={() => router.back()} className="hover:text-blue-600 transition-colors">
              ← 返回
            </button>
            <span>/</span>
            <Link href="/" className="hover:text-blue-600 transition-colors">首页</Link>
            <span>/</span>
            <Link href="/analysis" className="hover:text-blue-600 transition-colors">热点分析</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{keyword}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* 标题区域 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                detail.category === "技术领域" 
                  ? "bg-blue-100 text-blue-700" 
                  : "bg-green-100 text-green-700"
              }`}>
                {detail.category}
              </span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{detail.keyword}</h1>
          <p className="text-gray-600 text-lg leading-relaxed">{detail.description}</p>
        </div>

        {/* 热度趋势图 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📈 热度趋势</h2>
          <div className="flex items-end justify-between gap-4 h-64">
            {detail.heatTrend.map((item) => {
              const maxFreq = Math.max(...detail.heatTrend.map(t => t.frequency));
              const height = (item.frequency / maxFreq) * 100;
              return (
                <div key={item.year} className="flex-1 flex flex-col items-center">
                  <div 
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      item.trend === "上升" 
                        ? "bg-gradient-to-t from-green-400 to-green-500" 
                        : item.trend === "下降" 
                        ? "bg-gradient-to-t from-red-400 to-red-500"
                        : "bg-gradient-to-t from-blue-400 to-blue-500"
                    }`}
                    style={{ height: `${height}%` }}
                  >
                    <div className="text-center text-white font-bold pt-2">
                      {item.frequency}
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-gray-600">{item.year}</div>
                  <div className={`text-xs mt-1 ${
                    item.trend === "上升" ? "text-green-600" : 
                    item.trend === "下降" ? "text-red-600" : "text-blue-600"
                  }`}>
                    {item.trend === "上升" ? "↑" : item.trend === "下降" ? "↓" : "→"} {item.trend}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">* 数据来源：挑战杯获奖项目关键词统计</p>
        </div>

        {/* 发展趋势 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">🔮 发展趋势</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {detail.developmentTrends.map((trend, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
                <span className="text-purple-500 text-lg">•</span>
                <span className="text-gray-700">{trend}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 相关报道 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📰 相关报道</h2>
          <div className="space-y-4">
            {detail.relatedNews.map((news, index) => (
              <div key={index} className="border-b border-gray-100 pb-4 last:border-0">
                <a 
                  href={news.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                >
                  {news.title}
                </a>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span>{news.source}</span>
                  <span>•</span>
                  <span>{news.date}</span>
                </div>
                <p className="text-gray-600 mt-2">{news.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 最新技术 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">🔬 最新技术</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detail.latestTechnologies.map((tech, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-800">{tech.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs ${
                    tech.status === "已商用" ? "bg-green-100 text-green-700" :
                    tech.status === "广泛应用" ? "bg-blue-100 text-blue-700" :
                    tech.status === "快速发展" ? "bg-yellow-100 text-yellow-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {tech.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{tech.description}</p>
                <p className="text-gray-400 text-xs mt-2">{tech.year}年</p>
              </div>
            ))}
          </div>
        </div>

        {/* 商业化渠道 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">💼 商业化渠道</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {detail.commercialChannels.map((channel, index) => (
              <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                <h3 className="font-bold text-gray-800 text-lg mb-2">{channel.channel}</h3>
                <p className="text-gray-600 mb-4">{channel.description}</p>
                <div className="flex flex-wrap gap-2">
                  {channel.examples.map((example, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 相关获奖项目 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">🏆 相关获奖项目</h2>
          {relatedProjectDetails.length > 0 ? (
            <div className="space-y-4">
              {relatedProjectDetails.map((project, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg mb-2">{project.projectName}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span>{project.school}</span>
                        <span>•</span>
                        <span>{project.year}年</span>
                        <span>•</span>
                        <span className={`font-semibold ${
                          project.awardLevel?.includes("特等") ? "text-red-600" :
                          project.awardLevel?.includes("金") ? "text-yellow-600" :
                          project.awardLevel?.includes("一等") ? "text-blue-600" :
                          "text-gray-600"
                        }`}>
                          {project.awardLevel}
                        </span>
                      </div>
                      {'keywords' in project && project.keywords && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {project.keywords.map((kw: string, i: number) => (
                            <span key={i} className={`px-2 py-1 rounded text-xs ${
                              kw === keyword 
                                ? "bg-blue-500 text-white" 
                                : "bg-gray-100 text-gray-600"
                            }`}>
                              {kw}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    {'sourceUrl' in project && project.sourceUrl && (
                      <a 
                        href={project.sourceUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        查看详情 →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">暂无相关获奖项目数据</p>
          )}
        </div>

        {/* 相关政策 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📋 相关政策</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {detail.relatedPolicies.map((policy, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{policy.title}</h3>
                  <p className="text-sm text-gray-500">{policy.source} · {policy.year}</p>
                </div>
                <Link 
                  href={`/policies?keyword=${encodeURIComponent(policy.title)}`}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  查看 →
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* 其他热门关键词推荐 */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">🏷️ 其他热门关键词</h2>
          <div className="flex flex-wrap gap-3">
            {keywordDetails
              .filter(k => k.keyword !== keyword)
              .slice(0, 8)
              .map((k) => (
                <Link
                  key={k.keyword}
                  href={`/keywords/${encodeURIComponent(k.keyword)}`}
                  className="px-4 py-2 bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 rounded-full transition-colors"
                >
                  {k.keyword}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
