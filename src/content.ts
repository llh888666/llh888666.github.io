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
      '专注企业级 AI 应用从 0 到 1 架构与全栈工程落地，统筹中国移动集团 CDN「一平台三中台」（AIOps + 数据服务 / 评测 / AI 安全审计）与算力网关治理。',
      '兼具 FDE 前线交付与独立全栈能力（FastAPI / asyncio / Pydantic JSON Mode + Vue 3 / SSE + MCP / RAG Rerank / Higress 语义缓存与 TTFT 优化），研序 V2、AIDN、IPTV 三套在线系统均与 GitHub 真实业务仓库同源，可直接跑通完整业务流。',
    ],
    primaryCta: '预约 20 分钟交流',
    copyEmailCta: '复制邮箱',
    copiedEmailCta: '已复制邮箱',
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
    footerNote: '当前专注：一平台三中台（数据 · 评测 · 安全审计）· 研序',
  },

  projectYanxu: {
    title: '研序 · 研发效能工作台',
    badge: '扣减率 10% → 5%',
    description:
      '用需求 ID 串起交付批次、测试记录与归档原件，按条目核查缺项与扣减风险。已审批次核查扣减率较历史水平下降约 5 个百分点。',
    demoLabel: '进入工作台',
    demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    diagramSrc: './images/yanxu.png',
    diagramCaption: '研序 AI 研发效能与智能体协作平台架构图',
    stages: [
      {
        id: 'audit',
        label: '交付核查',
        accent: '#2563EB',
        softBg: '#EFF6FF',
        statusText: '缺项已定位',
        reqId: 'REQ-2026-0418',
        summary: '逐行核对归档月、需求归属与原件证据，公共纪要不抵扣单项验收。',
        metricLabel: '原件匹配',
        metricValue: '18 / 19 项',
      },
      {
        id: 'cosmic',
        label: 'COSMIC',
        accent: '#F97316',
        softBg: '#FFF7ED',
        statusText: '风险自检通过',
        reqId: 'EOMS-BATCH-11',
        summary: '从代码变更生成 EOMS 条目，规则校验与模型分析解耦，支持人工复核。',
        metricLabel: '年化减扣测算',
        metricValue: '约 250 万元',
      },
      {
        id: 'mcp',
        label: 'MCP 协同',
        accent: '#10B981',
        softBg: '#ECFDF5',
        statusText: '白名单放行',
        reqId: 'MCP-DRAFT-07',
        summary: '网页与智能体共用 FastAPI 权限校验，异步草稿在后台线程池生成。',
        metricLabel: '技术栈',
        metricValue: 'Vue 3 + FastAPI',
      },
    ] as YanxuStage[],
  },

  projectInfra: {
    title: 'AIDN · IPTV · HCDN',
    badge: '端边协同 · 302 调度',
    description:
      'Higress 统一路由自有 GPUStack 与外部模型；新疆 IPTV 经 OpenResty 统一回源；联通广东 HCDN 聚合机顶盒端侧算力并配置四重过载 302 兜底。',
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
    entries: [
      {
        period: '2026.04 — 至今',
        company: '卓望信息技术（北京）',
        role: 'AI 产品经理',
        summary: '负责中国移动集团 CDN「一平台三中台」AI 架构规划与落地，覆盖 AIOps、数据服务/评测/安全审计三中台、研序与 AIDN。',
      },
      {
        period: '2024.07 — 2026.04',
        company: '联通（广东）产业互联网有限公司',
        role: 'AI 解决方案架构师',
        summary: '支撑智慧港口、政务云与 HCDN 家庭终端边缘分发试点，主导编制 3 项省级团标。',
      },
      {
        period: '2023.11 — 2024.05',
        company: '深信服科技',
        role: 'FDE / 解决方案实习生',
        summary: '参与广东高校“3+2+1”云网安全改造与托管云交付，思科模拟器验证分区分域连通性，输出 30+ 次定制方案（满意度 95%）。',
      },
      {
        period: '2023.06 — 2023.10',
        company: '武汉金山云',
        role: '后端开发实习生 · 边缘云',
        summary: '参与大数据边缘云平台研发：Java 实现节点过载摘除与回滚，机器学习预测区域流量，Python 机器人运维并用 Power BI 建带宽看板。',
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
    title: '开启对话与项目演示',
    subtitle: '点击可一键复制微信或拨打电话；所有线上项目演示均保留原链接，可直接打开。',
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
        name: '研序 · AI 研发效能与智能体协作平台（2026.10 至今 · 独立产品 / FDE 全栈）',
        summary:
          '使用 SDD 定义规格并独立开发 Vue 3 + FastAPI 应用，按需求 ID 关联批次、任务与归档原件，支持 EOMS 条目生成与 COSMIC 核查自检。已审批次核查扣减率从约 10% 降至 5%。',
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
