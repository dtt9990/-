import Link from 'next/link';

// 首页只内联少量必要数据，避免 import 158KB 的大文件导致渲染卡顿

const currentCompetition = {
  year: 2026,
  type: "小挑",
  name: "第十五届挑战杯中国大学生创业计划竞赛",
  status: "筹备中",
  timeline: {
    小挑: { description: "创业计划竞赛" }
  }
};

const featuredProjects = [
  {
    id: 1,
    year: 2025,
    projectName: "后摩尔新型半导体原子级精确构筑与高性能器件应用",
    school: "清华大学",
    awardLevel: "特等奖",
    keywords: ["半导体", "新材料", "芯片"],
  },
  {
    id: 2,
    year: 2025,
    projectName: "基于分布式无缝柔性舵面的智能变体飞行器",
    school: "北京航空航天大学",
    awardLevel: "特等奖",
    keywords: ["无人机", "智能制造", "航空航天"],
  },
  {
    id: 3,
    year: 2025,
    projectName: "'助燃航天梦'——基于电点火方式的新概念绿色无毒ADN基空间发动机",
    school: "北京交通大学",
    awardLevel: "特等奖",
    keywords: ["航天", "新能源", "发动机"],
  },
  {
    id: 4,
    year: 2025,
    projectName: "全息波束赋形5G信号智能增强系统",
    school: "华中科技大学",
    awardLevel: "特等奖",
    keywords: ["5G", "通信技术", "人工智能"],
  },
  {
    id: 5,
    year: 2025,
    projectName: "不忘初'芯'，新信向'融'——基于存算一体芯片的无线通信系统",
    school: "南京大学",
    awardLevel: "特等奖",
    keywords: ["芯片", "存算一体", "通信"],
  },
  {
    id: 6,
    year: 2025,
    projectName: "智驭未来——基于多模态融合的自动驾驶决策系统",
    school: "清华大学",
    awardLevel: "国金",
    keywords: ["人工智能", "自动驾驶", "多模态融合"],
  },
];

const latestKeywords = [
  { keyword: "人工智能", frequency: 186, category: "技术领域", trend: "上升" },
  { keyword: "乡村振兴", frequency: 143, category: "政策热点", trend: "稳定" },
  { keyword: "大模型", frequency: 128, category: "技术领域", trend: "上升" },
  { keyword: "碳中和", frequency: 112, category: "政策热点", trend: "稳定" },
  { keyword: "智能制造", frequency: 98, category: "技术领域", trend: "上升" },
  { keyword: "新能源", frequency: 95, category: "技术领域", trend: "稳定" },
  { keyword: "智慧农业", frequency: 87, category: "技术领域", trend: "上升" },
  { keyword: "文化遗产", frequency: 76, category: "政策热点", trend: "稳定" },
  { keyword: "智慧医疗", frequency: 72, category: "技术领域", trend: "上升" },
  { keyword: "物联网", frequency: 68, category: "技术领域", trend: "稳定" },
  { keyword: "大数据", frequency: 65, category: "技术领域", trend: "稳定" },
  { keyword: "自动驾驶", frequency: 61, category: "技术领域", trend: "上升" },
  { keyword: "数字乡村", frequency: 58, category: "政策热点", trend: "上升" },
  { keyword: "新质生产力", frequency: 56, category: "政策热点", trend: "上升" },
  { keyword: "智慧养老", frequency: 54, category: "技术领域", trend: "上升" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-3xl sm:text-5xl font-bold mb-4 animate-fadeIn">
              挑战杯选题助手
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              帮助大学生快速了解挑战杯赛事、分析热点趋势、生成选题建议
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/assistant"
                className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl"
              >
                开始选题
              </Link>
              <Link
                href="/tracks"
                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-400 transition-all border border-blue-400"
              >
                了解赛道
              </Link>
              <Link
                href="/universities"
                className="px-6 py-3 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-400 transition-all border border-purple-400"
              >
                北京高校
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Current Competition Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6 sm:p-8 border border-orange-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium">
                    {currentCompetition.status}
                  </span>
                  <span className="text-gray-500 text-sm">{currentCompetition.year}年</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  {currentCompetition.name}
                </h2>
                <p className="text-gray-600">
                  {currentCompetition.type} - {currentCompetition.timeline[currentCompetition.type as keyof typeof currentCompetition.timeline]?.description}
                </p>
              </div>
              <Link
                href="/tracks"
                className="px-5 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-all"
              >
                查看赛道详情
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              number="1613"
              label="获奖案例"
              description="历年获奖项目"
            />
            <StatCard
              number="5"
              label="比赛赛道"
              description="小挑分类"
            />
            <StatCard
              number="30+"
              label="热点关键词"
              description="趋势分析"
            />
            <StatCard
              number="58+"
              label="政策文件"
              description="国家战略导向"
            />
          </div>
        </div>
      </section>

      {/* Hot Keywords Preview */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">热点关键词</h2>
            <Link href="/analysis" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              查看全部 →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {latestKeywords.map((kw, index) => {
              const size = getKeywordSize(kw.frequency);
              const color = getKeywordColor(kw.category);
              return (
                <Link
                  key={index}
                  href={`/analysis?keyword=${encodeURIComponent(kw.keyword)}`}
                  className={`keyword-item ${color} text-${size}`}
                >
                  {kw.keyword}
                  {kw.trend === '上升' && (
                    <span className="ml-1 text-xs">↑</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Winning Projects */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">获奖项目精选</h2>
            <Link href="/projects" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              查看全部 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            从0到1，轻松参赛
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon="📋"
              title="赛道解读"
              description="详细解读大挑、小挑各赛道要求，明确比赛方向"
              href="/tracks"
            />
            <FeatureCard
              icon="📊"
              title="热点分析"
              description="可视化展示历年获奖项目热点，政策趋势一目了然"
              href="/analysis"
            />
            <FeatureCard
              icon="🤖"
              title="AI选题助手"
              description="描述你的情况，AI为你生成可落地的选题建议"
              href="/assistant"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ number, label, description }: { number: string; label: string; description: string }) {
  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100 card-hover">
      <div className="text-2xl sm:text-3xl font-bold gradient-text">{number}</div>
      <div className="text-gray-900 font-medium mt-1">{label}</div>
      <div className="text-gray-500 text-sm">{description}</div>
    </div>
  );
}

function ProjectCard({ project }: { project: typeof featuredProjects[0] }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 card-hover">
      <div className="flex items-center gap-2 mb-3">
        <span className="tag tag-success">{project.awardLevel}</span>
        <span className="text-gray-400 text-sm">{project.year}</span>
      </div>
      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
        {project.projectName}
      </h3>
      <p className="text-gray-500 text-sm mb-3">{project.school}</p>
      <div className="flex flex-wrap gap-1">
        {project.keywords.slice(0, 3).map((kw, i) => (
          <span key={i} className="tag tag-primary text-xs">
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, href }: { icon: string; title: string; description: string; href: string }) {
  return (
    <Link href={href} className="block bg-gray-50 rounded-xl p-6 border border-gray-100 card-hover">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </Link>
  );
}

function getKeywordSize(frequency: number): string {
  if (frequency >= 150) return 'lg font-bold';
  if (frequency >= 100) return 'base font-semibold';
  if (frequency >= 50) return 'base font-medium';
  return 'sm';
}

function getKeywordColor(category: string): string {
  switch (category) {
    case '技术领域':
      return 'bg-blue-50 text-blue-600 hover:bg-blue-100';
    case '政策热点':
      return 'bg-purple-50 text-purple-600 hover:bg-purple-100';
    default:
      return 'bg-gray-50 text-gray-600 hover:bg-gray-100';
  }
}
