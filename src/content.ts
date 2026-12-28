export interface YanxuStage {
  id: string;
  label: string;
  accent: string;
  softBg: string;
  statusText: string;
  reqId: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
}

export interface DispatchMode {
  id: string;
  label: string;
  target: string;
  statusCode: string;
  latency: string;
  note: string;
  accent: string;
  image: string;
  imageCaption: string;
  demoUrl: string;
  demoLabel: string;
}

export interface CareerEntry {
  period: string;
  company: string;
  role: string;
  summary: string;
}

export interface SkillChip {
  id: string;
  label: string;
  category: 'ai' | 'eng' | 'infra' | 'product';
}

export interface PortalLink {
  id: string;
  label: string;
  sublabel: string;
  href?: string;
  copyValue?: string;
  external: boolean;
}

export interface DemoShortcut {
  label: string;
  href: string;
}

export const SITE_CONTENT = {
  profile: {
    name: '李立宏',
    englishName: 'Li Lihong',
    roleTagline: 'AI 产品经理 & FDE 全栈构建者',
    handle: '@llh888666',
    statusPill: '开放 AI 产品与技术交流',
    email: '13302583629@163.com',
    phone: '13302583629',
    wechat: 'xh40466',
    homepage: 'https://llh888666.github.io/',
    portfolioUrl: 'https://llh888666.github.io/product-lab/#projects',
    githubUrl: 'https://github.com/llh888666',
    cityTz: '北京 · CST',
    cityShort: '北京',
    timeZone: 'Asia/Shanghai',
    tzLabel: 'CST',
    coordinates: '39.90° N · 116.40° E',
    studioVibe: '中国移动集团 CDN · 卓望 AI 产品线',
    photos: {
      portrait: './images/profile.png',
      lifestyle: './images/sky.webp',
      lifestyleCaption: '李立宏 · 阿勒泰',
    },
    bioLines: [
      '负责中国移动集团 CDN「一平台三中台」（AIOps + 数据 / 评测 / 安全审计）与算力网关产品落地。',
      'FDE 独立全栈构建（FastAPI · Vue 3 · MCP · Higress）；研序（Pi Agent R39）、AIDN、IPTV 三套在线系统均与 GitHub 同源可交互。',
    ],
    primaryCta: '预约 20 分钟交流',
    copyEmailCta: '复制邮箱',
    copiedEmailCta: '已复制邮箱',
    heroMetrics: [
      { value: '10% → 5%', label: '研序送审核减率 · 年化约 250 万' },
      { value: '3 → 1 人月', label: 'IPTV 跨厂商调度独立交付提效' },
      { value: '3 套免密系统', label: 'GitHub 同源 · 10 张架构图' },
    ],
  },

  topBar: {
    soundReady: '音效：开启',
    soundMuted: '音效：静音',
    printLabel: '打印简介 PDF',
    vcardLabel: '保存 vCard (.vcf)',
    vcardToast: '已下载李立宏电子名片 (.vcf)，含电话、微信与邮箱',
  },

  mapTile: {
    title: '坐标与本地时间',
    zoomCity: '城市',
    zoomDistrict: '街区',
    beaconLabel: '工作坐标',
    footerNote: '当前专注：AIOps · 三大中台 · 研序',
  },

  liveWorkbenches: {
    title: '在线业务系统体验区',
    badge: '免密直达 · 无需登录',
    subtitle: '以下三套工作台均由个人 GitHub 真实业务仓库同源构建并脱敏部署，点开即可直接操作完整业务流程。',
    atlasLabel: '7 大项目与 10 张架构图谱',
    atlasUrl: 'https://llh888666.github.io/product-lab/#portfolio',
    items: [
      {
        id: 'yanxu',
        title: '研序 · Pi Agent 研发工作台',
        metric: '15 模块 · EMOS / COSMIC',
        accent: '#07685F',
        summary: '基于 Pi Agent Harness 的 AI 原生工作台：实操 EMOS/COSMIC 双控制台、AO 倍率生成、C01–C16 预审整改、四合一反馈评测与六步走台账。',
        tags: ['Pi Agent Harness', 'EMOS / COSMIC', 'C01–C16 预审'],
        href: 'https://llh888666.github.io/product-lab/yanxu/',
      },
      {
        id: 'aidn',
        title: 'AIDN 智算运营控制台',
        metric: '16 模块 · 语义缓存/拦截',
        accent: '#2563EB',
        summary: '操作 16 个网关与算力模块、查看 GPU 显存与 ECharts 用量趋势，现场试跑「模型路由 → 模拟调用」验证缓存命中与安全拦截。',
        tags: ['Higress + GPUStack', '模拟调用', 'RBAC 审计'],
        href: 'https://llh888666.github.io/product-lab/aidn/',
      },
      {
        id: 'iptv',
        title: '新疆移动 IPTV 调度平台',
        metric: '跨厂商回源 · 1 人月交付',
        accent: '#F97316',
        summary: '实测华为/中兴双域回源路由计算、策略版本下发、媒资黑名单拦截与告警闭环处置，内置浏览器 SQLite 引擎。',
        tags: ['OpenResty 选路', '黑名单 16s 生效', 'SQLite 沙盒'],
        href: 'https://llh888666.github.io/product-lab/iptv/',
      },
    ],
  },

  platformAtlas: {
    title: '中国移动集团 CDN ·「一平台、三中台」架构全景',
    badge: '核心主导架构 · 点击看大图',
    subtitle: '以 AIOps 智能体平台承接业务执行，三大中台分别解决数据供给、质量评测与安全溯源，避免重复建设。',
    detailLabel: '全部 7 大项目与详细复盘',
    detailUrl: 'https://llh888666.github.io/product-lab/#projects',
    pillars: [
      {
        id: 'aiops',
        shortTitle: 'AIOps 平台',
        roleTag: '一平台 · 执行',
        title: 'AIOps Skill Hub · 聚焦场景的 CDN 智能运维平台',
        stackBadge: 'Skill 编排 · MCP / API',
        accent: '#2563EB',
        image: './images/aiops-skill-hub.jpg',
        imageCaption: 'AIOps 平台 · 聚焦场景的 CDN Skill 智能体全景图',
        positioning: '将查询、分析、执行与报告四类原子能力沉淀为可复用 Skill，统一支撑客响助理、运维助手与经营分析三大场景。',
        highlights: [
          '统一接入群聊、工单与运维看板，识别诉求并编排 Skill 与 MCP 工具自动执行。',
          '高危配置变更设置人工确认边界，查询与派单全链路回传原会话。',
          '沉淀标准化运维动作，减少跨系统切屏与重复人工排查。',
        ],
        synergyNote: '负责任务运行与业务执行；实时指标与知识来自数据中台，调用经安全风控网关校验，结果回流评测中台。',
      },
      {
        id: 'data',
        shortTitle: '数据服务中台',
        roleTag: '数据供给',
        title: 'CDN 智能体数据服务中台（七层双通道架构）',
        stackBadge: 'Doris · PostgreSQL / pgvector',
        accent: '#07685F',
        image: './images/data-platform-arch.svg',
        imageCaption: 'CDN 智能体数据服务中台 · 七层双通道总体架构图',
        positioning: '面向智能体拆分结构化实时指标通道与非结构化 RAG 知识通道，遵循「实时数据查接口、业务知识走检索」。',
        highlights: [
          '结构化现网日志经中心双机协同接入 Doris / 数据湖仓，直接提供可信指标 API。',
          '运维手册与故障案例经解析切片入 PostgreSQL / pgvector 与原文库，实现混合召回与证据引用。',
          '避免全量现网数据向量化与大模型编造业务指标风险。',
        ],
        synergyNote: '保障 AI 有可信数据与知识可用，同时向评测中台提供标准指标与检索证据基线。',
      },
      {
        id: 'eval',
        shortTitle: '智能体评测中台',
        roleTag: '质量评测',
        title: 'CDN 智能体评测中台（Skill / RAG 持续评测）',
        stackBadge: 'Golden Set · 版本 Diff',
        accent: '#7C3AED',
        image: './images/eval-platform-arch.svg',
        imageCaption: 'CDN 智能体评测中台 · 双轨评测与四角色协同泳道架构图',
        positioning: '围绕运维 Skill 与知识库 RAG 做上线后持续评测与迭代回归，复用 AIOps 测试环境与审批流，不卡正常发版。',
        highlights: [
          '汇聚工单与安全审计脱敏回流，沉淀带标签与版本快照的 Golden Set 评测集。',
          '结合确定性规则校验、LLM-as-a-Judge 语义评判与运行轨迹分析，定位最早偏差点。',
          '支持新旧版本 Diff 对比与同批复测，并将知识缺口反哺数据服务中台。',
        ],
        synergyNote: '解决「AI 做得好不好」：专注准确率、召回率、任务完成率与迭代防退化。',
      },
      {
        id: 'risk',
        shortTitle: '安全风控与审计中台',
        roleTag: '安全溯源',
        title: '集团 AI 安全风控与全链路审计中台',
        stackBadge: '统一安全网关 · Trace ID',
        accent: '#D97706',
        image: './images/risk-audit-arch.svg',
        imageCaption: '集团 AI 安全风控与全链路审计中台 · 网关管控与 Trace 溯源架构图',
        positioning: '聚焦大模型、智能体、知识库与 MCP/Skill 进入生产后的安全治理，实现事前管控、事中监测、事后可追溯。',
        highlights: [
          '统一 AI 安全网关执行身份权限校验、输入防注入、敏感数据外发拦截与高危操作审批。',
          '唯一 Trace ID 串联模型、检索与工具全链路脱敏审计，提供调用链路/时间轴/数据溯源/风险关联四视图回放。',
          '建立集团 AI 资产台账（模型/智能体/知识库/Skill/MCP），异常时支持一键熔断。',
        ],
        synergyNote: '解决「AI 能不能做、是否安全」：与评测中台共享脱敏记录，清晰分工安全合规与输出质量。',
      },
    ],
  },

  projectYanxu: {
    title: '研序 · Pi Agent 平台',
    badge: '扣减率 10% → 5%',
    description:
      '自研 Pi Agent Harness 与双轨 AgentRunner 的 AI 原生应用，贯通六步走核查、EMOS/COSMIC 控制台与四合一反馈进化。',
    demoLabel: '进入工作台',
    demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    diagramSrc: './images/yanxu-arch.svg',
    diagramCaption: '研序平台 · 基于 Pi Agent 的 AI 原生研发效能与工作量治理架构图',
    stages: [
      {
        id: 'harness',
        label: 'Pi Agent',
        accent: '#2563EB',
        softBg: '#EFF6FF',
        statusText: '双轨执行器就绪',
        reqId: 'R39-HARNESS',
        summary: '确定性规则引擎（C01–C16）与语义 Skill 解耦，双轨 AgentRunner 支持 Python 底座与 Pi Agent 协议热插拔。',
        metricLabel: '缓存隔离',
        metricValue: '16 表零污染',
      },
      {
        id: 'cosmic',
        label: '工作量台',
        accent: '#F97316',
        softBg: '#FFF7ED',
        statusText: 'AO 倍率已核验',
        reqId: '2026Q4-21WA',
        summary: '在 EMOS/COSMIC 双控制台按 AO 基数一次确认生成草稿，支持合法三型免阻断、三轮批量整改与单过程 AI 撤销。',
        metricLabel: '年化减扣测算',
        metricValue: '约 250 万元',
      },
      {
        id: 'eval',
        label: '四合一迭代',
        accent: '#10B981',
        softBg: '#ECFDF5',
        statusText: '9/9 评测通过',
        reqId: 'EVAL-V1.2',
        summary: '离线解码 21WA/30WA ZIP/RAR 审核包（三色 + CFP + CMDI 锚点）提炼 Skill，九项评测通过后灰度启用或秒级回退。',
        metricLabel: '技术栈',
        metricValue: 'Vue 3 + FastAPI + MCP',
      },
    ] as YanxuStage[],
  },

  projectInfra: {
    title: 'AIDN · IPTV · HCDN',
    badge: '端边协同 · 302 调度',
    description:
      'Higress 路由混合算力、OpenResty 统一双厂商 IPTV 回源、HCDN 盘活机顶盒端侧分发并配过载兜底。',
    primaryDemoLabel: 'AIDN 控制台',
    primaryDemoUrl: 'https://llh888666.github.io/product-lab/aidn/',
    secondaryDemoLabel: 'IPTV 调度',
    secondaryDemoUrl: 'https://llh888666.github.io/product-lab/iptv/',
    modes: [
      {
        id: 'aidn-cache',
        label: '语义缓存',
        target: 'CDN 边缘 · 问答缓存',
        statusCode: '200 HIT',
        latency: '42 ms',
        note: '可复用问答在边缘命中，实时工单强制回源。',
        accent: '#2563EB',
        image: './images/diagram66.jpg',
        imageCaption: 'AI Token 平台 · 混合模型服务架构',
        demoUrl: 'https://llh888666.github.io/product-lab/aidn/',
        demoLabel: '进入 AIDN 控制台',
      },
      {
        id: 'iptv-route',
        label: 'IPTV 回源',
        target: 'OpenResty · 华为/中兴',
        statusCode: '302/403',
        latency: '16 s 生效',
        note: '同厂商优先、跨厂商互备，验证投入 3 人月压缩至 1 人月。',
        accent: '#F97316',
        image: './images/diagram67.png',
        imageCaption: '新疆移动 IPTV 一期统一内容存储调度架构',
        demoUrl: 'https://llh888666.github.io/product-lab/iptv/',
        demoLabel: '进入 IPTV 调度平台',
      },
      {
        id: 'hcdn-arch',
        label: 'HCDN 调度',
        target: 'GSLB + 302 · 端侧节点',
        statusCode: '327 Mbps',
        latency: '12.59 MB/s',
        note: '两级调度 + 动态泛域名 NS + NAT1 穿透，286 台终端累计分发 14.82 TB。',
        accent: '#10B981',
        image: './images/hcdn-arch.svg',
        imageCaption: 'HCDN 家庭终端边缘分发 · 两级调度与全链路解析架构',
        demoUrl: 'https://llh888666.github.io/product-lab/#projects',
        demoLabel: '查看 HCDN 完整案例',
      },
      {
        id: 'hcdn-guard',
        label: 'HCDN 安全',
        target: '四重过载 · 自动回源',
        statusCode: 'CPU ≤4%',
        latency: '断联 ≤10s',
        note: 'APK 内存 ≤3%、上行 ≤2MB，篡改 1 字节或资源超限即刻 302 回源大网。',
        accent: '#2563EB',
        image: './images/hcdn-guard.svg',
        imageCaption: 'HCDN 终端安全纳管、四重过载保护与平台子系统架构',
        demoUrl: 'https://llh888666.github.io/product-lab/#projects',
        demoLabel: '查看 HCDN 完整案例',
      },
    ] as DispatchMode[],
  },

  career: {
    title: '职业履历精选',
    subtitle: '2023 — 2026',
    eduFooter: {
      school: '中国地质大学（武汉）· 信管本科',
      highlights: 'GPA 88.4/100 · 4 项专利 · NVIDIA NCP · 阿里云 ACP · 雅思 6.5',
    },
    entries: [
      {
        period: '2026.04 — 至今',
        company: '卓望信息技术（北京）',
        role: 'AI 产品经理',
        summary: '统筹集团 CDN「一平台三中台」架构与落地，交付 AIOps、研序与 AIDN。',
      },
      {
        period: '2024.07 — 2026.04',
        company: '联通（广东）产业互联网',
        role: 'AI 解决方案架构师',
        summary: '落地智慧港口、政务云与 HCDN 边缘分发试点，主导 3 项省级团标。',
      },
      {
        period: '2023.11 — 2024.05',
        company: '深信服科技（实习）',
        role: 'FDE / 解决方案',
        summary: '交付高校“3+2+1”云网改造与托管云拓扑验证，30+ 次汇报满意度 95%。',
      },
      {
        period: '2023.06 — 2023.10',
        company: '武汉金山云（实习）',
        role: '后端开发 · 边缘云',
        summary: 'Java 节点过载摘除回滚、ML 流量预测、Python 运维机器人与 Grafana 看板。',
      },
    ] as CareerEntry[],
  },

  skillsTile: {
    title: '专长与工具箱',
    hint: '拖拽或点击标签排定关注优先级',
    shuffleLabel: '随机洗牌',
    resetLabel: '恢复默认',
    items: [
      { id: 'fastapi', label: 'FastAPI & asyncio', category: 'eng' },
      { id: 'vue-react', label: 'Vue 3 / React 全栈', category: 'eng' },
      { id: 'agent', label: 'Agent Harness & MCP', category: 'ai' },
      { id: 'rag', label: 'RAG 混合检索 / Rerank', category: 'ai' },
      { id: 'eval', label: 'LLM-as-a-Judge 评测', category: 'ai' },
      { id: 'gateway', label: 'Higress & GPUStack', category: 'infra' },
      { id: 'token', label: '语义缓存与 Token 治理', category: 'infra' },
      { id: 'cdn', label: 'OpenResty / CDN 调度', category: 'infra' },
      { id: 'sdd', label: 'SDD 规格驱动交付', category: 'product' },
      { id: 'docker', label: 'Docker & 限流熔断', category: 'eng' },
    ] as SkillChip[],
  },

  connectTile: {
    title: '联系与在线演示',
    subtitle: '一键复制微信或直拨电话；所有在线系统均可直接打开体验。',
    quickDemosTitle: '在线项目直达',
    quickDemos: [
      { label: '全部项目与架构', href: 'https://llh888666.github.io/product-lab/#projects' },
      { label: '研序工作台', href: 'https://llh888666.github.io/product-lab/yanxu/' },
      { label: 'AIDN 控制台', href: 'https://llh888666.github.io/product-lab/aidn/' },
      { label: 'IPTV 调度', href: 'https://llh888666.github.io/product-lab/iptv/' },
    ] as DemoShortcut[],
    portals: [
      {
        id: 'wechat',
        label: '微信联系',
        sublabel: 'xh40466（点击复制）',
        copyValue: 'xh40466',
        external: false,
      },
      {
        id: 'phone',
        label: '电话直拨',
        sublabel: '13302583629',
        href: 'tel:13302583629',
        external: false,
      },
      {
        id: 'portfolio',
        label: '深度作品集',
        sublabel: '7 大项目复盘与架构图谱',
        href: 'https://llh888666.github.io/product-lab/#projects',
        external: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        sublabel: 'github.com/llh888666',
        href: 'https://github.com/llh888666',
        external: true,
      },
    ] as PortalLink[],
    topicsTitle: '选一个议题发起预约',
    topics: ['AIOps 与智能体落地', '研发效能与研序实践', '算力治理与 AI 网关'],
  },

  bookingDrawer: {
    title: '预约 20 分钟交流',
    subtitle: '也可直接加微信 xh40466 或致电 13302583629，说明业务场景或想看的演示模块。',
    topicLabel: '交流议题',
    nameLabel: '你的称呼',
    namePlaceholder: '例如：张明 / 某某团队',
    contactLabel: '联系邮箱或微信',
    contactPlaceholder: 'name@company.com',
    slotLabel: '偏好时段（北京时间 CST）',
    slots: ['工作日午间 12:30', '工作日晚间 20:00', '周末上午 10:30'],
    noteLabel: '背景补充',
    notePlaceholder: '简述你想讨论的业务链路、系统边界或需要演示的项目模块...',
    submitMailLabel: '生成邮件并发送',
    copySummaryLabel: '复制预约摘要',
    copiedSummaryToast: '已复制预约信息，可直接粘贴发送',
  },

  printResume: {
    education: {
      school: '中国地质大学（武汉）',
      period: '2020.09 — 2024.06',
      major: '信息管理和信息系统 · 本科',
      detail: 'GPA 88.4 / 100，获优秀毕业生与优秀论文，拥有 4 项实用新型专利。',
    },
    certifications:
      'NVIDIA NCP-AI Operations · 阿里云 ACP（通过 ACE 笔试）· 人工智能应用工程师（高级）· 人工智能算法工程师（高级）· 雅思 6.5',
    selectedProjects: [
      {
        name: '研序 · 基于 Pi Agent 的 AI 原生研发效能与工作量治理平台（2026.10 至今 · 独立产品 / FDE 全栈）',
        summary:
          '使用 SDD 定义规格并独立交付 Vue 3（15 模块）+ FastAPI + MCP 应用，构建自研 Pi Agent Harness 与双轨 AgentRunner，覆盖六步走原件核查、EMOS/COSMIC 控制台、C01–C16 预审整改与集团审核四合一反馈九项评测闭环；已审批次核查扣减率从约 10% 降至 5%。',
        link: 'https://llh888666.github.io/product-lab/yanxu/',
      },
      {
        name: 'AIDN 与 AI Token 平台（2026.04 至今 · AI 产品架构师）',
        summary:
          '基于 Higress 构建统一网关，接入自有 GPUStack 算力与外部模型，按数据出域边界、时延与成本路由；边缘语义缓存与租户额度管理结合，核算百万 Token 成本。',
        link: 'https://llh888666.github.io/product-lab/aidn/',
      },
      {
        name: '新疆移动 IPTV 边缘内容存储调度平台（2026.05 — 2026.06 · FDE）',
        summary:
          '通过 OpenResty 实现华为、中兴两域统一回源与跨厂商互备，独立交付 20 余个管控与排障页面，验证阶段投入由 3 人月压缩至 1 人月，黑名单约 16 秒边缘生效。',
        link: 'https://llh888666.github.io/product-lab/iptv/',
      },
      {
        name: '联通广东 · HCDN 家庭终端边缘分发平台（2024.10 — 2025.06 · 方案与产品落地）',
        summary:
          '联合终端厂商完成机顶盒 ROM 守护进程与 APK 集成，基于两级 302 调度、动态泛域名 NS 解析与 TCP NAT1 穿透分担大网流量；试点 286 台终端累计分发 14.82 TB、峰值 327 Mbps，APK CPU ≤4%、内存 ≤3%、断联 10 秒内自动回源。',
        link: 'https://llh888666.github.io/product-lab/#projects',
      },
    ],
  },

  credit: {
    enabled: true,
    label: 'Template by VibeFather',
    href: 'https://vibefather.ai/t/tactile-bento-personal-card',
  },
} as const;
