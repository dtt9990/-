// 关键词详细数据 - 包含热度趋势、相关技术、商业化渠道等

export interface KeywordDetail {
  keyword: string;
  category: string;
  description: string;
  heatTrend: {
    year: number;
    frequency: number;
    trend: "上升" | "稳定" | "下降";
  }[];
  developmentTrends: string[];
  relatedNews: {
    title: string;
    source: string;
    date: string;
    url: string;
    summary: string;
  }[];
  latestTechnologies: {
    name: string;
    description: string;
    year: number;
    status: string;
  }[];
  commercialChannels: {
    channel: string;
    description: string;
    examples: string[];
  }[];
  relatedProjects: {
    projectName: string;
    school: string;
    year: number;
    awardLevel: string;
  }[];
  relatedPolicies: {
    title: string;
    source: string;
    year: string;
  }[];
}

export const keywordDetails: KeywordDetail[] = [
  {
    keyword: "人工智能",
    category: "技术领域",
    description: "人工智能（AI）是计算机科学的一个分支，致力于创建能够执行通常需要人类智能的任务的系统，包括学习、推理、问题解决、感知和语言理解。",
    heatTrend: [
      { year: 2021, frequency: 132, trend: "上升" },
      { year: 2022, frequency: 156, trend: "上升" },
      { year: 2023, frequency: 178, trend: "上升" },
      { year: 2024, frequency: 205, trend: "上升" },
      { year: 2025, frequency: 245, trend: "上升" }
    ],
    developmentTrends: [
      "大模型成为主流，GPT-4、Claude等引领行业发展",
      "多模态AI快速发展，文本、图像、音频、视频融合",
      "AI Agent成为新热点，自主智能体应用场景拓展",
      "边缘AI兴起，端侧智能部署加速",
      "AI安全与伦理日益重要，监管框架逐步完善",
      "行业AI深度应用，医疗、教育、金融等领域加速落地"
    ],
    relatedNews: [
      {
        title: "国务院发布《新一代人工智能发展规划》",
        source: "国务院",
        date: "2017-07-20",
        url: "https://www.gov.cn/zhengce/2017-07/20/content_5211996.htm",
        summary: "明确到2030年使中国人工智能理论、技术与应用总体达到世界领先水平"
      },
      {
        title: "AI大模型应用加速落地",
        source: "科技日报",
        date: "2024-06-15",
        url: "https://www.stdaily.com/",
        summary: "大模型技术在医疗、教育、金融等领域加速应用落地"
      },
      {
        title: "人工智能赋能新型工业化",
        source: "工信部",
        date: "2024-03-20",
        url: "https://www.miit.gov.cn/",
        summary: "推动人工智能与制造业深度融合，加速工业智能化转型"
      }
    ],
    latestTechnologies: [
      {
        name: "GPT-4o",
        description: "OpenAI推出的多模态大模型，支持文本、图像、音频实时处理",
        year: 2024,
        status: "已商用"
      },
      {
        name: "Claude 3.5",
        description: "Anthropic推出的大语言模型，在推理能力和安全性方面表现优异",
        year: 2024,
        status: "已商用"
      },
      {
        name: "Sora",
        description: "OpenAI推出的文生视频模型，可生成高质量视频内容",
        year: 2024,
        status: "测试中"
      },
      {
        name: "AI Agent",
        description: "具备自主决策能力的AI智能体，可完成复杂任务",
        year: 2024,
        status: "快速发展"
      },
      {
        name: "多模态大模型",
        description: "能够处理文本、图像、音频等多种模态数据的AI模型",
        year: 2023,
        status: "广泛应用"
      }
    ],
    commercialChannels: [
      {
        channel: "企业级AI解决方案",
        description: "为各行业提供定制化AI解决方案",
        examples: ["智能客服系统", "智能风控平台", "智能供应链优化", "智能营销系统"]
      },
      {
        channel: "AIaaS平台服务",
        description: "提供AI能力开放平台",
        examples: ["语音识别API", "图像识别API", "自然语言处理API", "大模型API服务"]
      },
      {
        channel: "垂直行业应用",
        description: "针对特定行业的AI应用产品",
        examples: ["医疗影像诊断", "智能教育平台", "智能驾驶系统", "智能工厂"]
      },
      {
        channel: "消费级AI产品",
        description: "面向个人用户的AI产品",
        examples: ["AI助手", "AI写作工具", "AI绘画工具", "AI视频编辑"]
      }
    ],
    relatedProjects: [
      { projectName: "智驭未来——基于多模态融合的自动驾驶决策系统", school: "清华大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "灵犀——基于脑机接口的渐冻人辅助沟通系统", school: "北京大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "星河AI——通用大模型赋能行业解决方案", school: "北京航空航天大学", year: 2024, awardLevel: "金奖" },
      { projectName: "慧眼识癌——基于AI的早期癌症筛查系统", school: "上海交通大学", year: 2023, awardLevel: "特等奖" },
      { projectName: "医智助手——AI辅助诊断系统", school: "上海交通大学", year: 2025, awardLevel: "一等奖" }
    ],
    relatedPolicies: [
      { title: "新一代人工智能发展规划", source: "国务院", year: "2017" },
      { title: "十四五规划和2035年远景目标纲要", source: "国务院", year: "2021" },
      { title: "数字中国建设整体布局规划", source: "国务院", year: "2023" },
      { title: "关于发展新质生产力的指导意见", source: "国务院", year: "2024" }
    ]
  },
  {
    keyword: "乡村振兴",
    category: "政策热点",
    description: "乡村振兴是党的十九大提出的重大战略，旨在实现农业农村现代化，包括产业振兴、人才振兴、文化振兴、生态振兴、组织振兴五个方面。",
    heatTrend: [
      { year: 2021, frequency: 125, trend: "稳定" },
      { year: 2022, frequency: 138, trend: "稳定" },
      { year: 2023, frequency: 145, trend: "稳定" },
      { year: 2024, frequency: 150, trend: "稳定" },
      { year: 2025, frequency: 155, trend: "稳定" }
    ],
    developmentTrends: [
      "数字乡村建设加速，农村数字化水平持续提升",
      "智慧农业成为重点，农业物联网应用普及",
      "农村电商蓬勃发展，直播带货成为新业态",
      "乡村文旅融合深化，乡村旅游品质提升",
      "农村人居环境持续改善，美丽乡村建设推进",
      "农业社会化服务体系完善，农业产业链延伸"
    ],
    relatedNews: [
      {
        title: "2023年中央一号文件发布",
        source: "国务院",
        date: "2023-02-13",
        url: "https://www.gov.cn/zhengce/2023-02/13/content_5741376.htm",
        summary: "全力抓好粮食生产，全面推进乡村振兴"
      },
      {
        title: "数字乡村发展行动计划",
        source: "网信办",
        date: "2022-01-26",
        url: "http://www.cac.gov.cn/",
        summary: "推进数字乡村建设，弥合城乡数字鸿沟"
      },
      {
        title: "农村电商助力乡村振兴",
        source: "商务部",
        date: "2024-05-20",
        url: "http://www.mofcom.gov.cn/",
        summary: "农村电商带动农产品销售，促进农民增收"
      }
    ],
    latestTechnologies: [
      {
        name: "智慧农业物联网",
        description: "农业环境监测、智能灌溉、精准施肥",
        year: 2024,
        status: "推广应用"
      },
      {
        name: "农业大数据平台",
        description: "农业生产数据分析、决策支持",
        year: 2023,
        status: "快速发展"
      },
      {
        name: "农产品溯源系统",
        description: "基于区块链的农产品全程溯源",
        year: 2023,
        status: "广泛应用"
      },
      {
        name: "智能农机装备",
        description: "无人驾驶农机、植保无人机",
        year: 2024,
        status: "加速普及"
      }
    ],
    commercialChannels: [
      {
        channel: "农村电商平台",
        description: "农产品线上销售渠道",
        examples: ["淘宝农村", "拼多多助农", "抖音直播带货", "京东农场"]
      },
      {
        channel: "智慧农业服务",
        description: "农业技术服务输出",
        examples: ["农业物联网系统", "农业SaaS平台", "农业顾问服务", "农技培训"]
      },
      {
        channel: "乡村文旅运营",
        description: "乡村旅游项目运营",
        examples: ["民宿运营", "乡村旅游规划", "农事体验项目", "乡村文化IP"]
      },
      {
        channel: "农村金融服务",
        description: "面向三农的金融服务",
        examples: ["农业保险", "农村小额贷款", "农业供应链金融", "农村支付服务"]
      }
    ],
    relatedProjects: [
      { projectName: "乡村振兴背景下农村电商发展路径研究", school: "浙江大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "农夫云——智慧农业全产业链服务平台", school: "中国农业大学", year: 2024, awardLevel: "金奖" },
      { projectName: "田间宝——农产品溯源与品牌化平台", school: "西北农林科技大学", year: 2024, awardLevel: "金奖" },
      { projectName: "乡村播客——直播助农综合服务平台", school: "四川大学", year: 2024, awardLevel: "金奖" },
      { projectName: "茶马新道——西部农产品冷链物流平台", school: "四川大学", year: 2022, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "乡村振兴促进法", source: "全国人大", year: "2021" },
      { title: "中央一号文件（历年）", source: "国务院", year: "连续多年" },
      { title: "十四五规划", source: "国务院", year: "2021" }
    ]
  },
  {
    keyword: "大模型",
    category: "技术领域",
    description: "大模型（Large Language Model, LLM）是基于深度学习的超大规模预训练模型，具有强大的语言理解和生成能力，是当前人工智能领域的核心技术突破。",
    heatTrend: [
      { year: 2022, frequency: 45, trend: "上升" },
      { year: 2023, frequency: 128, trend: "上升" },
      { year: 2024, frequency: 186, trend: "上升" },
      { year: 2025, frequency: 220, trend: "上升" }
    ],
    developmentTrends: [
      "模型规模持续增大，参数量突破万亿级别",
      "多模态大模型成为主流，文本、图像、视频融合",
      "垂直领域大模型加速落地，行业定制化趋势明显",
      "开源大模型生态繁荣，降低应用门槛",
      "大模型效率优化，推理成本持续下降",
      "AI Agent与RAG增强检索成为应用热点"
    ],
    relatedNews: [
      {
        title: "ChatGPT引发大模型热潮",
        source: "科技日报",
        date: "2023-03-15",
        url: "https://www.stdaily.com/",
        summary: "ChatGPT引爆全球大模型发展热潮，各国加速布局"
      },
      {
        title: "国产大模型加速发展",
        source: "新华社",
        date: "2024-05-20",
        url: "http://www.xinhuanet.com/",
        summary: "文心一言、通义千问等国产大模型快速迭代"
      },
      {
        title: "大模型赋能产业升级",
        source: "工信部",
        date: "2024-06-10",
        url: "https://www.miit.gov.cn/",
        summary: "大模型技术加速在各行业落地应用"
      }
    ],
    latestTechnologies: [
      {
        name: "GPT-4",
        description: "OpenAI推出的多模态大语言模型",
        year: 2023,
        status: "已商用"
      },
      {
        name: "Claude 3",
        description: "Anthropic推出的大语言模型",
        year: 2024,
        status: "已商用"
      },
      {
        name: "文心一言",
        description: "百度推出的知识增强大语言模型",
        year: 2023,
        status: "已商用"
      },
      {
        name: "通义千问",
        description: "阿里推出的大语言模型",
        year: 2023,
        status: "已商用"
      },
      {
        name: "RAG技术",
        description: "检索增强生成技术，提升模型准确性和时效性",
        year: 2024,
        status: "广泛应用"
      }
    ],
    commercialChannels: [
      {
        channel: "大模型API服务",
        description: "提供大模型能力开放服务",
        examples: ["OpenAI API", "文心一言API", "通义千问API", "智谱AI API"]
      },
      {
        channel: "企业级大模型",
        description: "为企业提供私有化部署大模型",
        examples: ["金融大模型", "医疗大模型", "法律大模型", "教育大模型"]
      },
      {
        channel: "大模型应用开发",
        description: "基于大模型开发应用产品",
        examples: ["智能客服", "AI写作助手", "代码助手", "知识库问答"]
      }
    ],
    relatedProjects: [
      { projectName: "星河AI——通用大模型赋能行业解决方案", school: "北京航空航天大学", year: 2024, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "新一代人工智能发展规划", source: "国务院", year: "2017" },
      { title: "数字中国建设整体布局规划", source: "国务院", year: "2023" }
    ]
  },
  {
    keyword: "碳中和",
    category: "政策热点",
    description: "碳中和是指企业、团体或个人在一定时间内直接或间接产生的温室气体排放总量，通过植树造林、节能减排等形式，以抵消自身产生的二氧化碳排放量，实现二氧化碳'零排放'。",
    heatTrend: [
      { year: 2021, frequency: 85, trend: "上升" },
      { year: 2022, frequency: 98, trend: "上升" },
      { year: 2023, frequency: 112, trend: "稳定" },
      { year: 2024, frequency: 118, trend: "稳定" },
      { year: 2025, frequency: 125, trend: "稳定" }
    ],
    developmentTrends: [
      "双碳目标加速推进，碳达峰时间表明确",
      "新能源产业快速发展，可再生能源占比提升",
      "碳交易市场不断扩大，碳定价机制完善",
      "绿色金融蓬勃发展，ESG投资成为主流",
      "碳捕获与封存技术（CCS）加速发展",
      "企业碳管理需求增长，碳足迹追踪普及"
    ],
    relatedNews: [
      {
        title: "碳达峰碳中和行动方案发布",
        source: "国务院",
        date: "2021-10-24",
        url: "https://www.gov.cn/zhengce/2021-10/24/content_5644613.htm",
        summary: "明确2030年碳达峰、2060年碳中和目标"
      },
      {
        title: "全国碳排放权交易市场启动",
        source: "生态环境部",
        date: "2021-07-16",
        url: "https://www.mee.gov.cn/",
        summary: "全国碳市场正式启动交易，覆盖电力行业"
      },
      {
        title: "新能源产业高速发展",
        source: "国家能源局",
        date: "2024-06-05",
        url: "http://www.nea.gov.cn/",
        summary: "风电、光伏装机容量持续增长"
      }
    ],
    latestTechnologies: [
      {
        name: "碳捕获与封存（CCS）",
        description: "从排放源捕获二氧化碳并封存的技术",
        year: 2024,
        status: "示范应用"
      },
      {
        name: "绿色氢能",
        description: "利用可再生能源制取的清洁氢气",
        year: 2023,
        status: "快速发展"
      },
      {
        name: "智能碳管理系统",
        description: "企业碳排放监测、核算、报告系统",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "新型储能技术",
        description: "电化学储能、压缩空气储能等",
        year: 2024,
        status: "加速发展"
      }
    ],
    commercialChannels: [
      {
        channel: "碳资产管理",
        description: "碳配额管理、碳交易服务",
        examples: ["碳资产管理系统", "碳交易咨询", "碳中和认证", "CCER项目开发"]
      },
      {
        channel: "新能源开发",
        description: "可再生能源项目开发运营",
        examples: ["光伏电站", "风电场", "储能项目", "充电桩运营"]
      },
      {
        channel: "节能环保服务",
        description: "节能减排技术服务",
        examples: ["节能改造", "环保设备", "能源管理", "循环经济"]
      }
    ],
    relatedProjects: [
      { projectName: "碳索者——企业碳排放智能监测与优化平台", school: "同济大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "绿源动力——分布式光伏储能一体化解决方案", school: "华中科技大学", year: 2024, awardLevel: "金奖" },
      { projectName: "蓝天卫士——工业废气智能治理系统", school: "北京理工大学", year: 2024, awardLevel: "金奖" },
      { projectName: "碳足迹追踪——企业碳管理系统", school: "中山大学", year: 2022, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "碳达峰碳中和行动方案", source: "国务院", year: "2021" },
      { title: "十四五规划", source: "国务院", year: "2021" }
    ]
  },
  {
    keyword: "智能制造",
    category: "技术领域",
    description: "智能制造是将人工智能、物联网、大数据等先进技术融入制造过程，实现产品设计、生产、管理、服务等环节的智能化。",
    heatTrend: [
      { year: 2021, frequency: 76, trend: "上升" },
      { year: 2022, frequency: 89, trend: "上升" },
      { year: 2023, frequency: 98, trend: "上升" },
      { year: 2024, frequency: 112, trend: "上升" },
      { year: 2025, frequency: 125, trend: "上升" }
    ],
    developmentTrends: [
      "工业互联网加速普及，制造业数字化转型加快",
      "数字孪生技术在制造业广泛应用",
      "机器人自动化程度持续提升",
      "柔性制造、定制化生产成为趋势",
      "工业软件国产化替代加速",
      "智能制造与绿色制造深度融合"
    ],
    relatedNews: [
      {
        title: "智能制造发展规划发布",
        source: "工信部",
        date: "2021-12-28",
        url: "https://www.miit.gov.cn/",
        summary: "明确智能制造发展目标和重点任务"
      },
      {
        title: "工业互联网创新发展行动计划",
        source: "工信部",
        date: "2021-01-13",
        url: "https://www.miit.gov.cn/",
        summary: "推动工业互联网基础设施建设"
      }
    ],
    latestTechnologies: [
      {
        name: "工业数字孪生",
        description: "构建工厂虚拟镜像，实现虚实融合",
        year: 2024,
        status: "推广应用"
      },
      {
        name: "协作机器人",
        description: "人机协作的柔性机器人系统",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "工业AI质检",
        description: "基于深度学习的产品质量检测",
        year: 2023,
        status: "成熟应用"
      },
      {
        name: "MES系统",
        description: "制造执行系统，实现生产过程数字化",
        year: 2023,
        status: "普及应用"
      }
    ],
    commercialChannels: [
      {
        channel: "智能工厂解决方案",
        description: "工厂智能化改造整体方案",
        examples: ["智能产线", "智慧物流", "数字车间", "智能仓储"]
      },
      {
        channel: "工业软件",
        description: "制造业专用软件产品",
        examples: ["MES系统", "ERP系统", "PLM系统", "SCADA系统"]
      },
      {
        channel: "工业机器人",
        description: "工业自动化设备",
        examples: ["焊接机器人", "装配机器人", "码垛机器人", "AGV小车"]
      }
    ],
    relatedProjects: [
      { projectName: "智造工匠——工业互联网智能检测平台", school: "西安交通大学", year: 2021, awardLevel: "特等奖" },
      { projectName: "云智造——工业互联网智能制造平台", school: "哈尔滨工业大学", year: 2024, awardLevel: "金奖" },
      { projectName: "智能建造大师——建筑机器人一体化施工系统", school: "东南大学", year: 2025, awardLevel: "一等奖" }
    ],
    relatedPolicies: [
      { title: "十四五规划", source: "国务院", year: "2021" },
      { title: "智能制造发展规划", source: "工信部", year: "2021" }
    ]
  },
  {
    keyword: "智慧农业",
    category: "技术领域",
    description: "智慧农业是运用物联网、大数据、人工智能等现代信息技术，实现农业生产的精准化、智能化管理。",
    heatTrend: [
      { year: 2021, frequency: 58, trend: "上升" },
      { year: 2022, frequency: 72, trend: "上升" },
      { year: 2023, frequency: 85, trend: "上升" },
      { year: 2024, frequency: 98, trend: "上升" },
      { year: 2025, frequency: 110, trend: "上升" }
    ],
    developmentTrends: [
      "农业物联网快速普及，智能监测设备广泛应用",
      "农业大数据平台建设加速，数据驱动决策",
      "无人机植保成为常态，农业机械化水平提升",
      "智能温室大棚发展迅速，设施农业智能化",
      "农业机器人研发加速，采摘、除草等环节自动化",
      "农业供应链数字化，农产品可追溯体系完善"
    ],
    relatedNews: [
      {
        title: "数字农业农村发展规划发布",
        source: "农业农村部",
        date: "2020-01-20",
        url: "http://www.moa.gov.cn/",
        summary: "推进农业农村数字化发展"
      },
      {
        title: "智慧农业应用典型案例",
        source: "农业农村部",
        date: "2024-04-15",
        url: "http://www.moa.gov.cn/",
        summary: "发布智慧农业应用优秀案例"
      }
    ],
    latestTechnologies: [
      {
        name: "农业物联网",
        description: "农田环境监测、智能灌溉系统",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "农业无人机",
        description: "植保无人机、测绘无人机",
        year: 2024,
        status: "普及应用"
      },
      {
        name: "农业AI识别",
        description: "病虫害识别、作物长势监测",
        year: 2023,
        status: "成熟应用"
      },
      {
        name: "智能温室",
        description: "温室环境智能控制系统",
        year: 2024,
        status: "快速发展"
      }
    ],
    commercialChannels: [
      {
        channel: "农业物联网设备",
        description: "农业监测设备销售",
        examples: ["土壤传感器", "气象站", "智能灌溉设备", "环境监测仪"]
      },
      {
        channel: "农业SaaS服务",
        description: "农业管理软件服务",
        examples: ["农场管理系统", "农产品溯源", "病虫害预警", "农事记录"]
      },
      {
        channel: "农业技术服务",
        description: "农业技术咨询服务",
        examples: ["种植指导", "农技培训", "土壤检测", "病虫害防治"]
      }
    ],
    relatedProjects: [
      { projectName: "农夫云——智慧农业全产业链服务平台", school: "中国农业大学", year: 2024, awardLevel: "金奖" },
      { projectName: "农芯智慧——精准农业物联网系统", school: "中国农业大学", year: 2025, awardLevel: "一等奖" },
      { projectName: "智慧粮仓——粮食仓储智能管理系统", school: "河南农业大学", year: 2023, awardLevel: "一等奖" }
    ],
    relatedPolicies: [
      { title: "中央一号文件", source: "国务院", year: "历年" },
      { title: "数字农业农村发展规划", source: "农业农村部", year: "2020" }
    ]
  },
  {
    keyword: "新能源",
    category: "技术领域",
    description: "新能源是指除传统化石能源外的清洁能源，包括太阳能、风能、生物质能、地热能、海洋能等，是实现碳中和目标的重要支撑。",
    heatTrend: [
      { year: 2021, frequency: 72, trend: "稳定" },
      { year: 2022, frequency: 78, trend: "稳定" },
      { year: 2023, frequency: 85, trend: "稳定" },
      { year: 2024, frequency: 95, trend: "上升" },
      { year: 2025, frequency: 105, trend: "上升" }
    ],
    developmentTrends: [
      "光伏发电成本持续下降，装机容量快速增长",
      "风电进入平价时代，海上风电加速发展",
      "储能技术突破，新型储能装机规模扩大",
      "新能源汽车渗透率快速提升",
      "氢能产业政策支持力度加大",
      "新能源与智能电网深度融合"
    ],
    relatedNews: [
      {
        title: "可再生能源发展规划发布",
        source: "国家能源局",
        date: "2022-06-01",
        url: "http://www.nea.gov.cn/",
        summary: "明确可再生能源发展目标"
      },
      {
        title: "新能源汽车产业发展规划",
        source: "国务院",
        date: "2020-11-02",
        url: "https://www.gov.cn/",
        summary: "推动新能源汽车高质量发展"
      }
    ],
    latestTechnologies: [
      {
        name: "钙钛矿太阳能电池",
        description: "新一代高效光伏技术",
        year: 2024,
        status: "研发突破"
      },
      {
        name: "固态电池",
        description: "高能量密度电池技术",
        year: 2024,
        status: "加速研发"
      },
      {
        name: "海上风电",
        description: "深远海风电技术",
        year: 2024,
        status: "快速发展"
      },
      {
        name: "氢燃料电池",
        description: "清洁能源动力系统",
        year: 2024,
        status: "示范应用"
      }
    ],
    commercialChannels: [
      {
        channel: "光伏发电",
        description: "光伏电站开发与运营",
        examples: ["分布式光伏", "集中式光伏电站", "光伏组件", "逆变器"]
      },
      {
        channel: "新能源汽车",
        description: "新能源汽车产业链",
        examples: ["整车制造", "动力电池", "充电设施", "电机电控"]
      },
      {
        channel: "储能系统",
        description: "储能产品与服务",
        examples: ["电池储能", "储能变流器", "储能系统集成", "储能运营服务"]
      }
    ],
    relatedProjects: [
      { projectName: "新型钙钛矿太阳能电池材料研究", school: "南开大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "绿源动力——分布式光伏储能一体化解决方案", school: "华中科技大学", year: 2024, awardLevel: "金奖" },
      { projectName: "碳中和先锋——新型高效光伏材料", school: "南开大学", year: 2021, awardLevel: "特等奖" }
    ],
    relatedPolicies: [
      { title: "碳达峰碳中和行动方案", source: "国务院", year: "2021" },
      { title: "可再生能源发展规划", source: "国家能源局", year: "2022" }
    ]
  },
  {
    keyword: "量子科技",
    category: "技术领域",
    description: "量子科技是利用量子力学原理进行信息处理和传输的前沿技术，包括量子计算、量子通信、量子测量等，是国家战略科技力量的重要组成部分。",
    heatTrend: [
      { year: 2021, frequency: 28, trend: "上升" },
      { year: 2022, frequency: 36, trend: "上升" },
      { year: 2023, frequency: 45, trend: "上升" },
      { year: 2024, frequency: 56, trend: "上升" },
      { year: 2025, frequency: 68, trend: "上升" }
    ],
    developmentTrends: [
      "量子计算机研发加速，比特数量持续突破",
      "量子通信网络建设推进，量子密钥分发应用",
      "量子测量技术精度提升，应用场景拓展",
      "量子芯片研发取得进展，国产化程度提高",
      "量子软件生态逐步完善",
      "量子计算云平台开放，降低使用门槛"
    ],
    relatedNews: [
      {
        title: "量子科技发展规划纲要发布",
        source: "科技部",
        date: "2021-10-25",
        url: "https://www.most.gov.cn/",
        summary: "明确量子科技发展路线图"
      },
      {
        title: "量子计算机研发取得突破",
        source: "新华社",
        date: "2024-01-15",
        url: "http://www.xinhuanet.com/",
        summary: "国产量子计算机性能达到国际先进水平"
      }
    ],
    latestTechnologies: [
      {
        name: "超导量子计算机",
        description: "基于超导量子比特的量子计算机",
        year: 2024,
        status: "研发突破"
      },
      {
        name: "量子密钥分发",
        description: "无条件安全的量子通信技术",
        year: 2024,
        status: "示范应用"
      },
      {
        name: "量子模拟",
        description: "模拟复杂量子系统",
        year: 2023,
        status: "快速发展"
      }
    ],
    commercialChannels: [
      {
        channel: "量子计算云服务",
        description: "提供量子计算能力服务",
        examples: ["量子云平台", "量子算法服务", "量子计算培训"]
      },
      {
        channel: "量子通信产品",
        description: "量子通信设备与解决方案",
        examples: ["量子密钥分发设备", "量子网络设备", "量子安全解决方案"]
      }
    ],
    relatedProjects: [
      { projectName: "量子密盾——基于量子通信的金融安全系统", school: "中国科学技术大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "量子云图——量子计算云平台", school: "中国科学技术大学", year: 2022, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "十四五规划", source: "国务院", year: "2021" },
      { title: "关于发展新质生产力的指导意见", source: "国务院", year: "2024" }
    ]
  },
  {
    keyword: "脑机接口",
    category: "技术领域",
    description: "脑机接口（BCI）是一种在大脑与外部设备之间建立直接通信通道的技术，可用于医疗康复、辅助沟通、神经调控等领域。",
    heatTrend: [
      { year: 2021, frequency: 15, trend: "上升" },
      { year: 2022, frequency: 20, trend: "上升" },
      { year: 2023, frequency: 28, trend: "上升" },
      { year: 2024, frequency: 38, trend: "上升" },
      { year: 2025, frequency: 52, trend: "上升" }
    ],
    developmentTrends: [
      "非侵入式脑机接口技术快速进步",
      "植入式脑机接口临床试验取得突破",
      "脑机接口在医疗康复领域应用拓展",
      "脑机接口与AI技术深度融合",
      "消费级脑机接口产品涌现",
      "伦理规范和监管框架逐步建立"
    ],
    relatedNews: [
      {
        title: "脑机接口临床试验取得突破",
        source: "科技日报",
        date: "2024-01-30",
        url: "https://www.stdaily.com/",
        summary: "脑机接口帮助瘫痪患者恢复运动能力"
      },
      {
        title: "脑机接口产业加速发展",
        source: "工信部",
        date: "2024-06-20",
        url: "https://www.miit.gov.cn/",
        summary: "脑机接口被列入未来产业发展重点"
      }
    ],
    latestTechnologies: [
      {
        name: "侵入式脑机接口",
        description: "植入电极直接读取脑信号",
        year: 2024,
        status: "临床试验"
      },
      {
        name: "非侵入式脑机接口",
        description: "通过头戴设备读取脑电信号",
        year: 2024,
        status: "产品化"
      },
      {
        name: "脑机接口AI解码",
        description: "AI算法解码脑信号意图",
        year: 2024,
        status: "快速发展"
      }
    ],
    commercialChannels: [
      {
        channel: "医疗康复",
        description: "帮助残障人士恢复功能",
        examples: ["义肢控制", "渐冻人沟通", "中风康复", "脊髓损伤恢复"]
      },
      {
        channel: "消费级产品",
        description: "面向普通用户的脑机接口",
        examples: ["专注力训练", "睡眠监测", "冥想辅助", "游戏交互"]
      }
    ],
    relatedProjects: [
      { projectName: "灵犀——基于脑机接口的渐冻人辅助沟通系统", school: "北京大学", year: 2025, awardLevel: "特等奖" }
    ],
    relatedPolicies: [
      { title: "关于发展新质生产力的指导意见", source: "国务院", year: "2024" }
    ]
  },
  {
    keyword: "低空经济",
    category: "政策热点",
    description: "低空经济是以各类有人驾驶和无人驾驶航空器的低空飞行活动为牵引，辐射带动相关领域融合发展的综合性经济形态。",
    heatTrend: [
      { year: 2022, frequency: 12, trend: "上升" },
      { year: 2023, frequency: 25, trend: "上升" },
      { year: 2024, frequency: 48, trend: "上升" },
      { year: 2025, frequency: 72, trend: "上升" }
    ],
    developmentTrends: [
      "无人机物流配送加速落地",
      "eVTOL电动垂直起降飞行器研发突破",
      "低空空域管理改革推进",
      "城市空中交通概念兴起",
      "无人机在农业、巡检等领域应用扩大",
      "低空经济产业链逐步完善"
    ],
    relatedNews: [
      {
        title: "低空经济首次写入政府工作报告",
        source: "国务院",
        date: "2024-03-05",
        url: "https://www.gov.cn/",
        summary: "低空经济被列为新增长引擎"
      },
      {
        title: "无人机物流配送试点推广",
        source: "民航局",
        date: "2024-05-15",
        url: "http://www.caac.gov.cn/",
        summary: "多城市开展无人机配送试点"
      }
    ],
    latestTechnologies: [
      {
        name: "eVTOL",
        description: "电动垂直起降飞行器",
        year: 2024,
        status: "研发突破"
      },
      {
        name: "无人机配送",
        description: "末端物流无人机配送",
        year: 2024,
        status: "试点运营"
      },
      {
        name: "低空交通管理系统",
        description: "低空空域运行管理系统",
        year: 2024,
        status: "建设推进"
      }
    ],
    commercialChannels: [
      {
        channel: "无人机物流",
        description: "无人机配送服务",
        examples: ["外卖配送", "快递配送", "医疗物资配送", "农产品配送"]
      },
      {
        channel: "无人机服务",
        description: "行业应用服务",
        examples: ["电力巡检", "测绘航拍", "农业植保", "应急救援"]
      },
      {
        channel: "eVTOL制造",
        description: "电动飞行器研发制造",
        examples: ["载人eVTOL", "货运eVTOL", "飞行汽车"]
      }
    ],
    relatedProjects: [
      { projectName: "低空之眼——无人机物流配送系统", school: "南京航空航天大学", year: 2025, awardLevel: "一等奖" }
    ],
    relatedPolicies: [
      { title: "关于发展新质生产力的指导意见", source: "国务院", year: "2024" }
    ]
  },
  {
    keyword: "新质生产力",
    category: "政策热点",
    description: "新质生产力是以科技创新为主导、实现关键性颠覆性技术突破而产生的生产力，摆脱了传统增长路径，具有高科技、高效能、高质量特征，是推动高质量发展的内在要求和重要着力点。",
    heatTrend: [
      { year: 2023, frequency: 45, trend: "上升" },
      { year: 2024, frequency: 156, trend: "上升" },
      { year: 2025, frequency: 198, trend: "上升" }
    ],
    developmentTrends: [
      "人工智能成为核心驱动力，大模型应用加速落地",
      "量子计算、脑机接口等前沿技术加速突破",
      "新能源、新材料等战略性新兴产业快速发展",
      "数字经济与实体经济深度融合",
      "传统产业智能化改造和数字化转型加速",
      "绿色低碳技术成为新质生产力重要组成"
    ],
    relatedNews: [
      {
        title: "习近平关于发展新质生产力的重要论述",
        source: "新华社",
        date: "2024-01-31",
        url: "http://www.xinhuanet.com/",
        summary: "发展新质生产力是推动高质量发展的内在要求"
      },
      {
        title: "政府工作报告首次写入新质生产力",
        source: "国务院",
        date: "2024-03-05",
        url: "https://www.gov.cn/",
        summary: "大力推进现代化产业体系建设，加快发展新质生产力"
      },
      {
        title: "关于发展新质生产力的指导意见发布",
        source: "国务院",
        date: "2024-07-01",
        url: "https://www.gov.cn/",
        summary: "明确新质生产力发展路径和重点任务"
      }
    ],
    latestTechnologies: [
      {
        name: "通用人工智能",
        description: "具有跨领域学习能力的AI系统",
        year: 2024,
        status: "快速发展"
      },
      {
        name: "量子计算机",
        description: "突破传统计算极限的量子计算设备",
        year: 2024,
        status: "研发突破"
      },
      {
        name: "脑机接口",
        description: "大脑与外部设备直接通信的技术",
        year: 2024,
        status: "临床试验"
      },
      {
        name: "合成生物学",
        description: "设计和构建新的生物系统",
        year: 2024,
        status: "产业应用"
      },
      {
        name: "氢能技术",
        description: "清洁高效的能源技术",
        year: 2024,
        status: "示范应用"
      }
    ],
    commercialChannels: [
      {
        channel: "AI大模型服务",
        description: "大模型API、AI解决方案",
        examples: ["文心一言", "通义千问", "智谱AI", "百川智能"]
      },
      {
        channel: "智能装备制造",
        description: "智能制造装备和系统",
        examples: ["工业机器人", "智能产线", "数字孪生系统", "智能检测设备"]
      },
      {
        channel: "新能源产业",
        description: "新能源技术和产品",
        examples: ["光伏发电", "储能系统", "新能源汽车", "氢燃料电池"]
      },
      {
        channel: "数字经济服务",
        description: "数字化转型解决方案",
        examples: ["云服务", "大数据平台", "工业互联网", "智慧城市"]
      }
    ],
    relatedProjects: [
      { projectName: "星河AI——通用大模型赋能行业解决方案", school: "北京航空航天大学", year: 2024, awardLevel: "金奖" },
      { projectName: "量子密盾——基于量子通信的金融安全系统", school: "中国科学技术大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "智驭未来——基于多模态融合的自动驾驶决策系统", school: "清华大学", year: 2025, awardLevel: "特等奖" }
    ],
    relatedPolicies: [
      { title: "关于发展新质生产力的指导意见", source: "国务院", year: "2024" },
      { title: "十四五规划和2035年远景目标纲要", source: "国务院", year: "2021" },
      { title: "数字中国建设整体布局规划", source: "国务院", year: "2023" }
    ]
  },
  {
    keyword: "数字经济",
    category: "政策热点",
    description: "数字经济是以数据资源为关键要素，以现代信息网络为主要载体，以信息通信技术融合应用、全要素数字化转型为重要推动力的新经济形态，是构建现代化经济体系的重要引擎。",
    heatTrend: [
      { year: 2021, frequency: 88, trend: "上升" },
      { year: 2022, frequency: 105, trend: "上升" },
      { year: 2023, frequency: 125, trend: "上升" },
      { year: 2024, frequency: 145, trend: "上升" },
      { year: 2025, frequency: 168, trend: "上升" }
    ],
    developmentTrends: [
      "数字经济规模持续扩大，GDP占比超过40%",
      "产业数字化深入推进，传统行业加速转型",
      "数字产业化创新发展，核心技术自主可控",
      "数据要素市场化配置，数据资产价值释放",
      "数字基础设施加快完善，算力网络建设推进",
      "数字治理体系逐步健全，数据安全日益重要"
    ],
    relatedNews: [
      {
        title: "数字中国建设整体布局规划发布",
        source: "国务院",
        date: "2023-02-27",
        url: "https://www.gov.cn/zhengce/2023-02/27/content_5743484.htm",
        summary: "数字中国建设全面提速，数字经济迎来新机遇"
      },
      {
        title: "数据要素市场化配置改革加速",
        source: "国家发改委",
        date: "2024-01-05",
        url: "https://www.ndrc.gov.cn/",
        summary: "数据资产入表、数据交易市场建设加速推进"
      },
      {
        title: "数字经济促进法起草工作启动",
        source: "全国人大",
        date: "2024-05-20",
        url: "http://www.npc.gov.cn/",
        summary: "数字经济法治保障体系加快完善"
      }
    ],
    latestTechnologies: [
      {
        name: "云计算",
        description: "弹性可扩展的计算服务",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "大数据平台",
        description: "海量数据存储与分析平台",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "区块链",
        description: "去中心化分布式账本技术",
        year: 2024,
        status: "快速发展"
      },
      {
        name: "工业互联网",
        description: "工业全要素连接的网络平台",
        year: 2024,
        status: "加速普及"
      }
    ],
    commercialChannels: [
      {
        channel: "云服务",
        description: "云计算基础设施服务",
        examples: ["阿里云", "腾讯云", "华为云", "百度智能云"]
      },
      {
        channel: "SaaS服务",
        description: "软件即服务",
        examples: ["企业协作软件", "客户管理系统", "财务软件", "人力资源系统"]
      },
      {
        channel: "数据服务",
        description: "数据采集、处理、分析服务",
        examples: ["数据中台", "数据治理", "数据可视化", "数据交易"]
      },
      {
        channel: "数字化转型服务",
        description: "企业数字化转型咨询与实施",
        examples: ["数字化咨询", "IT实施", "流程优化", "组织变革"]
      }
    ],
    relatedProjects: [
      { projectName: "云智造——工业互联网智能制造平台", school: "哈尔滨工业大学", year: 2024, awardLevel: "金奖" },
      { projectName: "数据星河——企业数据资产化管理平台", school: "复旦大学", year: 2025, awardLevel: "一等奖" },
      { projectName: "数智供应链——基于区块链的供应链金融平台", school: "上海财经大学", year: 2024, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "数字中国建设整体布局规划", source: "国务院", year: "2023" },
      { title: "十四五数字经济发展规划", source: "国务院", year: "2022" },
      { title: "数据二十条", source: "国务院", year: "2022" }
    ]
  },
  {
    keyword: "生物制造",
    category: "技术领域",
    description: "生物制造是利用生物体或其组成部分（如细胞、酶等）进行物质加工和产品生产的技术体系，涵盖生物基材料、生物化工、生物制药等领域，是战略性新兴产业的重要组成部分。",
    heatTrend: [
      { year: 2021, frequency: 32, trend: "上升" },
      { year: 2022, frequency: 45, trend: "上升" },
      { year: 2023, frequency: 62, trend: "上升" },
      { year: 2024, frequency: 85, trend: "上升" },
      { year: 2025, frequency: 108, trend: "上升" }
    ],
    developmentTrends: [
      "合成生物学技术突破，加速生物制造产业化",
      "生物基材料替代传统石化材料",
      "细胞工厂规模化生产高附加值产品",
      "酶催化技术在绿色制造中广泛应用",
      "生物制药产业快速发展",
      "生物制造与碳中和目标紧密结合"
    ],
    relatedNews: [
      {
        title: "生物制造产业发展行动计划发布",
        source: "工信部",
        date: "2024-02-15",
        url: "https://www.miit.gov.cn/",
        summary: "明确生物制造产业发展目标和重点任务"
      },
      {
        title: "合成生物学研究成果丰硕",
        source: "科技日报",
        date: "2024-06-20",
        url: "https://www.stdaily.com/",
        summary: "合成生物学在医药、材料、能源等领域取得重要突破"
      },
      {
        title: "生物基材料替代加速",
        source: "国家发改委",
        date: "2024-04-10",
        url: "https://www.ndrc.gov.cn/",
        summary: "生物基材料在包装、纺织等行业应用推广"
      }
    ],
    latestTechnologies: [
      {
        name: "合成生物学",
        description: "设计和构建新的生物系统",
        year: 2024,
        status: "产业应用"
      },
      {
        name: "细胞工厂",
        description: "利用细胞生产目标产物",
        year: 2024,
        status: "快速发展"
      },
      {
        name: "酶工程技术",
        description: "酶的定向进化与固定化",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "生物3D打印",
        description: "生物材料和细胞的3D打印",
        year: 2024,
        status: "研发突破"
      }
    ],
    commercialChannels: [
      {
        channel: "生物制药",
        description: "生物技术药物研发生产",
        examples: ["抗体药物", "疫苗", "细胞治疗", "基因治疗"]
      },
      {
        channel: "生物基材料",
        description: "可降解生物材料",
        examples: ["PLA材料", "PHA材料", "生物塑料", "生物纤维"]
      },
      {
        channel: "生物化工",
        description: "生物催化生产化学品",
        examples: ["生物乙醇", "生物柴油", "有机酸", "氨基酸"]
      },
      {
        channel: "生物服务",
        description: "生物技术服务",
        examples: ["基因测序", "合成DNA", "蛋白表达", "生物检测"]
      }
    ],
    relatedProjects: [
      { projectName: "生物智造——细胞工厂平台", school: "清华大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "绿塑未来——生物可降解材料研发", school: "华东理工大学", year: 2024, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "生物制造产业发展行动计划", source: "工信部", year: "2024" },
      { title: "十四五生物经济发展规划", source: "国家发改委", year: "2022" },
      { title: "关于发展新质生产力的指导意见", source: "国务院", year: "2024" }
    ]
  },
  {
    keyword: "半导体",
    category: "技术领域",
    description: "半导体是指常温下导电性能介于导体与绝缘体之间的材料，是集成电路、光电子器件、传感器等电子信息产品的核心基础，是国家战略性、基础性、先导性产业。",
    heatTrend: [
      { year: 2021, frequency: 68, trend: "稳定" },
      { year: 2022, frequency: 75, trend: "稳定" },
      { year: 2023, frequency: 85, trend: "上升" },
      { year: 2024, frequency: 98, trend: "上升" },
      { year: 2025, frequency: 115, trend: "上升" }
    ],
    developmentTrends: [
      "芯片国产化替代加速，自主可控能力提升",
      "先进制程技术突破，7nm及以下工艺研发",
      "第三代半导体材料（碳化硅、氮化镓）快速发展",
      "chiplet（芯粒）技术成为新方向",
      "AI芯片需求爆发，专用芯片设计繁荣",
      "半导体设备国产化进程加快"
    ],
    relatedNews: [
      {
        title: "集成电路产业发展推进纲要发布",
        source: "国务院",
        date: "2020-08-04",
        url: "https://www.gov.cn/",
        summary: "明确集成电路产业发展目标和支持政策"
      },
      {
        title: "国产芯片研发取得重要进展",
        source: "科技日报",
        date: "2024-05-15",
        url: "https://www.stdaily.com/",
        summary: "多款国产高性能芯片实现量产"
      },
      {
        title: "第三代半导体产业化加速",
        source: "工信部",
        date: "2024-03-20",
        url: "https://www.miit.gov.cn/",
        summary: "碳化硅、氮化镓材料在新能源汽车等领域广泛应用"
      }
    ],
    latestTechnologies: [
      {
        name: "先进制程工艺",
        description: "7nm、5nm及以下芯片制造工艺",
        year: 2024,
        status: "研发突破"
      },
      {
        name: "第三代半导体",
        description: "碳化硅、氮化镓宽禁带半导体",
        year: 2024,
        status: "产业化应用"
      },
      {
        name: "Chiplet",
        description: "芯粒技术，模块化芯片设计",
        year: 2024,
        status: "快速发展"
      },
      {
        name: "AI芯片",
        description: "人工智能专用芯片",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "EDA软件",
        description: "电子设计自动化软件",
        year: 2024,
        status: "国产化突破"
      }
    ],
    commercialChannels: [
      {
        channel: "芯片设计",
        description: "集成电路设计服务",
        examples: ["AI芯片设计", "汽车芯片设计", "物联网芯片设计", "电源管理芯片"]
      },
      {
        channel: "芯片制造",
        description: "晶圆代工和制造",
        examples: ["逻辑芯片制造", "存储芯片制造", "模拟芯片制造", "功率器件制造"]
      },
      {
        channel: "封装测试",
        description: "芯片封装和测试服务",
        examples: ["先进封装", "晶圆级封装", "系统级封装", "芯片测试"]
      },
      {
        channel: "半导体设备",
        description: "半导体制造设备",
        examples: ["光刻机", "刻蚀设备", "薄膜沉积设备", "检测设备"]
      }
    ],
    relatedProjects: [
      { projectName: "芯动中国——国产高性能GPU芯片研发", school: "清华大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "碳芯科技——第三代半导体功率器件", school: "电子科技大学", year: 2024, awardLevel: "金奖" },
      { projectName: "智芯未来——AIoT芯片设计平台", school: "浙江大学", year: 2024, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "集成电路产业发展推进纲要", source: "国务院", year: "2020" },
      { title: "十四五规划", source: "国务院", year: "2021" },
      { title: "新时期促进集成电路产业和软件产业高质量发展的若干政策", source: "国务院", year: "2020" }
    ]
  },
  {
    keyword: "新能源汽车",
    category: "技术领域",
    description: "新能源汽车是指采用新型动力系统，完全或主要依靠新型能源驱动的汽车，包括纯电动汽车、插电式混合动力汽车、燃料电池汽车等，是汽车产业转型升级的重要方向。",
    heatTrend: [
      { year: 2021, frequency: 95, trend: "上升" },
      { year: 2022, frequency: 118, trend: "上升" },
      { year: 2023, frequency: 145, trend: "上升" },
      { year: 2024, frequency: 168, trend: "上升" },
      { year: 2025, frequency: 185, trend: "稳定" }
    ],
    developmentTrends: [
      "新能源汽车渗透率快速提升，超过30%",
      "动力电池技术持续进步，能量密度提升",
      "快充技术突破，充电时间大幅缩短",
      "智能网联汽车加速发展",
      "自动驾驶技术逐步落地",
      "换电模式、V2G等新商业模式探索"
    ],
    relatedNews: [
      {
        title: "新能源汽车产业发展规划发布",
        source: "国务院",
        date: "2020-11-02",
        url: "https://www.gov.cn/zhengce/2020-11/02/content_5556716.htm",
        summary: "明确新能源汽车产业发展目标和路径"
      },
      {
        title: "新能源汽车购置补贴延续",
        source: "财政部",
        date: "2022-09-26",
        url: "https://www.mof.gov.cn/",
        summary: "延续新能源汽车购置补贴政策"
      },
      {
        title: "智能网联汽车准入试点启动",
        source: "工信部",
        date: "2024-01-15",
        url: "https://www.miit.gov.cn/",
        summary: "智能网联汽车上路通行试点启动"
      }
    ],
    latestTechnologies: [
      {
        name: "固态电池",
        description: "高能量密度、高安全性电池",
        year: 2024,
        status: "加速研发"
      },
      {
        name: "800V高压快充",
        description: "高压快充技术，缩短充电时间",
        year: 2024,
        status: "产业应用"
      },
      {
        name: "一体化压铸",
        description: "车身制造工艺创新",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "智能驾驶",
        description: "L2+/L3级自动驾驶技术",
        year: 2024,
        status: "快速落地"
      },
      {
        name: "V2X通信",
        description: "车与万物互联技术",
        year: 2024,
        status: "示范应用"
      }
    ],
    commercialChannels: [
      {
        channel: "整车制造",
        description: "新能源汽车整车生产",
        examples: ["纯电动轿车", "纯电动SUV", "插电混动车型", "增程式电动车"]
      },
      {
        channel: "动力电池",
        description: "电池研发生产",
        examples: ["锂电池", "固态电池", "电池管理系统", "电池回收"]
      },
      {
        channel: "充电设施",
        description: "充电桩建设运营",
        examples: ["直流快充桩", "交流慢充桩", "换电站", "充电运营平台"]
      },
      {
        channel: "智能座舱",
        description: "车载智能化系统",
        examples: ["智能中控", "车载娱乐系统", "HUD抬头显示", "智能语音助手"]
      }
    ],
    relatedProjects: [
      { projectName: "智驭未来——基于多模态融合的自动驾驶决策系统", school: "清华大学", year: 2025, awardLevel: "特等奖" },
      { projectName: "电池管家——新能源汽车动力电池全生命周期管理平台", school: "北京理工大学", year: 2024, awardLevel: "金奖" },
      { projectName: "绿行中国——新能源汽车充电网络优化平台", school: "天津大学", year: 2023, awardLevel: "金奖" }
    ],
    relatedPolicies: [
      { title: "新能源汽车产业发展规划（2021-2035）", source: "国务院", year: "2020" },
      { title: "智能汽车创新发展战略", source: "发改委", year: "2020" },
      { title: "关于提振汽车消费的措施", source: "国务院", year: "2023" }
    ]
  },
  {
    keyword: "银发经济",
    category: "政策热点",
    description: "银发经济是围绕老年人群体形成的新兴经济形态，涵盖养老服务、医疗健康、老年用品、文化娱乐等领域，是应对人口老龄化、促进经济发展的重要着力点。",
    heatTrend: [
      { year: 2021, frequency: 35, trend: "稳定" },
      { year: 2022, frequency: 48, trend: "上升" },
      { year: 2023, frequency: 65, trend: "上升" },
      { year: 2024, frequency: 88, trend: "上升" },
      { year: 2025, frequency: 112, trend: "上升" }
    ],
    developmentTrends: [
      "人口老龄化加速，银发经济市场规模扩大",
      "智慧养老技术应用普及",
      "医养结合模式不断创新",
      "老年用品消费升级，适老化产品需求增长",
      "老年教育与文旅市场兴起",
      "长期护理保险制度逐步完善"
    ],
    relatedNews: [
      {
        title: "关于发展银发经济增进老年人福祉的意见",
        source: "国务院",
        date: "2024-01-15",
        url: "https://www.gov.cn/zhengce/2024-01/15/content_6925764.htm",
        summary: "首次出台支持银发经济发展的专门政策"
      },
      {
        title: "智慧养老应用试点示范",
        source: "工信部",
        date: "2024-03-20",
        url: "https://www.miit.gov.cn/",
        summary: "推动智慧养老产业发展"
      },
      {
        title: "医养结合服务规范发布",
        source: "卫健委",
        date: "2024-05-10",
        url: "http://www.nhc.gov.cn/",
        summary: "规范医养结合服务标准"
      }
    ],
    latestTechnologies: [
      {
        name: "智慧养老平台",
        description: "养老服务信息化管理平台",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "健康监测设备",
        description: "可穿戴健康监测设备",
        year: 2024,
        status: "普及应用"
      },
      {
        name: "康复机器人",
        description: "老年康复训练机器人",
        year: 2024,
        status: "示范应用"
      },
      {
        name: "智能家居",
        description: "适老化智能家居系统",
        year: 2024,
        status: "快速发展"
      }
    ],
    commercialChannels: [
      {
        channel: "养老服务",
        description: "养老机构及社区养老服务",
        examples: ["养老院", "社区养老中心", "居家养老服务", "日间照料中心"]
      },
      {
        channel: "老年健康",
        description: "老年医疗健康服务",
        examples: ["慢病管理", "康复护理", "健康管理", "老年体检"]
      },
      {
        channel: "老年用品",
        description: "适老化产品",
        examples: ["助听器", "轮椅", "老年手机", "智能手环"]
      },
      {
        channel: "老年教育",
        description: "老年教育与娱乐",
        examples: ["老年大学", "在线课程", "文化旅游", "老年活动中心"]
      }
    ],
    relatedProjects: [
      { projectName: "银龄守护——智慧养老服务平台", school: "华中科技大学", year: 2024, awardLevel: "金奖" },
      { projectName: "康养云——医养结合一体化服务平台", school: "武汉大学", year: 2025, awardLevel: "一等奖" }
    ],
    relatedPolicies: [
      { title: "关于发展银发经济增进老年人福祉的意见", source: "国务院", year: "2024" },
      { title: "十四五老龄事业发展规划", source: "国务院", year: "2022" },
      { title: "智慧健康养老产业发展行动计划", source: "工信部", year: "2021" }
    ]
  },
  {
    keyword: "文化遗产",
    category: "政策热点",
    description: "文化遗产是人类历史发展过程中遗留下来的具有历史、艺术、科学价值的遗物和遗迹，包括物质文化遗产和非物质文化遗产。",
    heatTrend: [
      { year: 2021, frequency: 62, trend: "稳定" },
      { year: 2022, frequency: 68, trend: "稳定" },
      { year: 2023, frequency: 75, trend: "稳定" },
      { year: 2024, frequency: 82, trend: "稳定" },
      { year: 2025, frequency: 88, trend: "稳定" }
    ],
    developmentTrends: [
      "文化遗产数字化保护加速",
      "VR/AR技术让文化遗产'活'起来",
      "非遗传承与创新融合发展",
      "文化遗产与旅游深度融合",
      "国潮文化兴起带动文创产业",
      "文化遗产国际交流合作加强"
    ],
    relatedNews: [
      {
        title: "非遗保护工作取得新进展",
        source: "文化和旅游部",
        date: "2024-06-10",
        url: "https://www.mct.gov.cn/",
        summary: "新增一批国家级非遗代表性项目"
      },
      {
        title: "数字技术助力文化遗产保护",
        source: "科技日报",
        date: "2024-05-20",
        url: "https://www.stdaily.com/",
        summary: "数字化手段让文化遗产永久保存"
      }
    ],
    latestTechnologies: [
      {
        name: "三维扫描重建",
        description: "高精度数字化文化遗产",
        year: 2024,
        status: "广泛应用"
      },
      {
        name: "VR沉浸式体验",
        description: "虚拟现实展示文化遗产",
        year: 2024,
        status: "推广应用"
      },
      {
        name: "AI文物修复",
        description: "人工智能辅助文物修复",
        year: 2024,
        status: "研发应用"
      }
    ],
    commercialChannels: [
      {
        channel: "文创产品",
        description: "文化遗产主题文创产品",
        examples: ["故宫文创", "敦煌文创", "非遗工艺品", "博物馆衍生品"]
      },
      {
        channel: "文旅项目",
        description: "文化遗产主题旅游",
        examples: ["博物馆运营", "非遗体验", "文化街区", "遗址公园"]
      },
      {
        channel: "数字内容",
        description: "文化遗产数字化内容",
        examples: ["数字博物馆", "VR体验", "文化IP授权", "文化纪录片"]
      }
    ],
    relatedProjects: [
      { projectName: "非遗新声——传统文化数字化传播平台", school: "中央美术学院", year: 2024, awardLevel: "金奖" },
      { projectName: "丝路数字博物馆——文化遗产数字化保护与传播", school: "敦煌研究院", year: 2024, awardLevel: "金奖" },
      { projectName: "古籍焕新——古籍数字化修复与保护系统", school: "武汉大学", year: 2025, awardLevel: "一等奖" }
    ],
    relatedPolicies: [
      { title: "关于进一步加强非物质文化遗产保护工作的意见", source: "文化和旅游部", year: "2021" }
    ]
  }
];

// 获取关键词详情
export function getKeywordDetail(keyword: string): KeywordDetail | undefined {
  return keywordDetails.find(k => k.keyword === keyword);
}

// 获取所有关键词列表
export function getAllKeywords(): string[] {
  return keywordDetails.map(k => k.keyword);
}
