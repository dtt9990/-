# 🏆 挑战杯选题助手

> 帮助大学生快速了解挑战杯赛事、分析热点趋势、生成选题建议的一站式平台

**在线访问：** [tiaozhanbei-helper.vercel.app](https://tiaozhanbei-helper.vercel.app)

---

## ✨ 功能特色

- **赛道中心** — 详细解读大挑、小挑各赛道要求，明确参赛方向
- **获奖项目库** — 收录 1613 个 2019-2025 年真实获奖项目，支持多维度筛选
- **热点分析** — 可视化关键词词云与年度趋势，洞察选题方向
- **政策热点** — 收录 58+ 条国家最新政策文件，覆盖 AI+、低空经济、新型储能、银发经济等热点方向
- **北京高校** — 汇聚北京高校挑战杯获奖项目信息
- **AI 选题助手** — 描述你的情况，获取个性化选题建议

## 🗂️ 技术栈

- **框架**：Next.js 14 (App Router)
- **样式**：Tailwind CSS v4
- **语言**：TypeScript
- **部署**：Vercel

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

## 📁 项目结构

```
src/
├── app/
│   ├── page.tsx              # 首页
│   ├── tracks/               # 赛道中心
│   ├── projects/             # 获奖项目库
│   ├── analysis/             # 热点分析
│   ├── policies/             # 政策热点
│   ├── universities/         # 北京高校
│   ├── assistant/            # AI 选题助手
│   └── keywords/[keyword]/   # 关键词详情
├── data/
│   ├── competitions.ts       # 赛事、政策、获奖项目数据
│   └── keywords.ts           # 关键词详情数据
public/
└── data/
    └── projects.json         # 1613 条获奖项目数据
```

## 📊 数据来源

- 挑战杯官网公开获奖信息
- 政府公开政策文件（gov.cn 等）
- 各高校官网公开数据

## 📄 License

MIT
