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
      '负责中国移动集团 CDN 智能运维平台与数据、评测、安全三大中台产品规划落地，专注把复杂 AI 能力转化为可算账的业务效率。',
      '具备前线全栈独立交付能力（FastAPI · Vue 3 · MCP · 网关调度），研序、AIDN、IPTV 三套在线系统均与 GitHub 仓库同源、免密直达。',
    ],
    primaryCta: '预约 20 分钟交流',
    copyEmailCta: '复制邮箱',
    copiedEmailCta: '已复制邮箱',
    heroMetrics: [
      { value: '10% → 5%', label: '研序已审批次 · 工作量扣减率' },
      { value: '3 → 1 人月', label: 'IPTV 跨厂商调度独立交付提效' },
      { value: '3 套免密系统', label: 'GitHub 同源 · 16 张架构图' },
    ],
  },

  topBar: {
    soundReady: '音效：开启',
    soundMuted: '音效：静音',
    printLabel: '打印简历',
    pdfLabel: '下载简历 PDF',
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
    subtitle: '从一条需求、一次模型调用或一次视频播放开始，体验三个项目如何解决实际业务问题。',
    atlasLabel: '7 大项目与 16 张架构图谱',
    atlasUrl: 'https://llh888666.github.io/product-lab/#portfolio',
    items: [
      {
        id: 'yanxu',
        title: '研序 · AI 研发与工作量工作台',
        metric: '极简三卡片 · 扣减率 10%→5%',
        accent: '#07685F',
        positioning: '让产品和研发从需求台账直接整理交付材料和工作量明细。',
        pain: '验收原件容易漏交，同一项工作重复填报，审核退回后难找原因。',
        value: '送审前检查缺件和重复项，已审批次的工作量扣减率从约 10% 降至 5%。',
        tags: ['现有需求出 EMOS', '集团表出 COSMIC', '按审核意见改规则'],
        href: 'https://llh888666.github.io/product-lab/yanxu/',
      },
      {
        id: 'aidn',
        title: 'AIDN · 智算与模型网关控制台',
        metric: '16 模块 · 语义缓存省算力',
        accent: '#2563EB',
        positioning: '为业务团队提供统一入口，调用自有服务器和外部大模型。',
        pain: '敏感数据不能随意外发，重复问题消耗算力，各部门用量难核算。',
        value: '敏感请求留在本地，常见问答可复用结果，部门能查清每次调用的成本。',
        tags: ['内外模型分流', '边缘语义缓存', '租户成本核算'],
        href: 'https://llh888666.github.io/product-lab/aidn/',
      },
      {
        id: 'iptv',
        title: '新疆移动 IPTV 内容调度平台',
        metric: '跨厂商互备 · 3→1 人月交付',
        accent: '#F97316',
        positioning: '让华为和中兴两套视频库互为备份，统一决定从哪里取片。',
        pain: '两套系统分别存片占用空间，一侧故障时需要人工切换。',
        value: '按每部片副本从 7 份减至 4 份测算，同等空间理论上可多存 75% 的片源。',
        tags: ['双厂商互备调度', '黑名单 16s 拦截', '理论多存 75% 片源'],
        href: 'https://llh888666.github.io/product-lab/iptv/',
      },
    ],
  },

  platformAtlas: {
    title: '中国移动集团 CDN ·「一平台、三中台」架构全景',
    badge: '定位 · 痛点 · 价值 · 点击看大图',
    subtitle: '以 AIOps 平台承接一线运维执行，用数据、评测、安全三大中台分别解决“数据真不真、回答好不好、调用安不安全”。',
    detailLabel: '全部 7 大项目与详细复盘',
    detailUrl: 'https://llh888666.github.io/product-lab/#projects',
    pillars: [
      {
        id: 'aiops',
        shortTitle: 'AIOps 平台',
        roleTag: '一平台 · 执行',
        title: 'AIOps · 客户响应、运维与运营分析',
        stackBadge: '技能编排 · 客响 / 运维 / 运营',
        accent: '#2563EB',
        image: './atlas/business-1.png',
        imageCaption: 'AIOps · CDN 智能运维全景',
        positioning: '让客服、运维和运营人员在同一处查问题、派工单、看结果。',
        pain: '报障在群里，告警和工单分散在不同系统，值班人员反复抄录。',
        value: '客响自动派单 2,949 单，按每单 90 秒估算，节省约 73.7 小时。',
        synergyNote: '负责一线任务运行；实时指标与经验来自数据中台，调用经安全网关校验，结果回流评测中台持续优化。',
      },
      {
        id: 'data',
        shortTitle: '数据服务中台',
        roleTag: '数据供给',
        title: 'CDN 智能体数据服务中台',
        stackBadge: '实时查数 · 手册检索',
        accent: '#07685F',
        image: './atlas/business-2.png',
        imageCaption: '数据服务中台 · 指标与知识检索',
        positioning: '为运维助手提供实时数字和有出处的排障建议。',
        pain: '日志量大，手册版本多，同一个问题常查到不同口径的答案。',
        value: '值班人员能核对数据时间、统计口径和手册原文，减少重复查证。',
        synergyNote: '解决“AI 有没有可信数据可用”，同时为评测中台提供标准指标与原文证据基线。',
      },
      {
        id: 'eval',
        shortTitle: '智能体评测中台',
        roleTag: '质量评测',
        title: 'CDN 智能体评测中台',
        stackBadge: '历史工单 · 新旧版本对比',
        accent: '#7C3AED',
        image: './atlas/business-3.png',
        imageCaption: '评测中台 · 运维助手版本对比',
        positioning: '用同一批真实问题，对比两个版本的回答和执行过程。',
        pain: '改好一个场景后，其他场景可能出错，人工抽查很难发现。',
        value: '研发能定位第一处错误，产品能根据失败案例判断能否发布。',
        synergyNote: '解决“AI 做得好不好”，并将发现的知识缺口反哺数据服务中台补齐文档。',
      },
      {
        id: 'risk',
        shortTitle: '安全风控与审计中台',
        roleTag: '安全溯源',
        title: '集团 AI 安全风控与全链路审计中台',
        stackBadge: '统一安全网关 · 全链路追踪号',
        accent: '#D97706',
        image: './atlas/business-4.png',
        imageCaption: '安全风控中台 · AI 调用与审计',
        positioning: '统一检查谁能查数据、谁能改配置、哪些内容能发给外部模型。',
        pain: '多个助手分别接入业务系统，权限难统一，异常操作难追查。',
        value: '越权请求及时拦截，敏感操作留给人工审批，事后可按编号复查。',
        synergyNote: '解决“AI 能不能做、是否安全”，与评测中台共享脱敏记录，清晰分工安全合规与输出质量。',
      },
    ],
  },

  projectYanxu: {
    title: '研序 · AI 研发工作台',
    badge: '扣减率 10% → 5%',
    positioning: '让产品和研发从需求台账直接整理交付材料和工作量明细。',
    pain: '验收原件容易漏交，同一项工作重复填报，审核退回后难找原因。',
    value: '送审前检查缺件和重复项，已审批次的工作量扣减率从约 10% 降至 5%。',
    demoLabel: '进入工作台',
    demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    diagramSrc: './atlas/business-5.png',
        diagramCaption: '研序 · 研发交付与工作量送审',
    stages: [
      {
        id: 'emos',
        label: '出 EMOS',
        accent: '#2563EB',
        softBg: '#EFF6FF',
        statusText: '需求直出清单',
        reqId: '步骤 01 · EMOS',
        summary: '直接拉取研序现有需求、任务与交付原件，一键生成并导出 16 列标准 EMOS 申报清单，省去人工反复抄表。',
        metricLabel: '适用场景',
        metricValue: '月度/季度申报起草',
      },
      {
        id: 'cosmic',
        label: '出 COSMIC',
        accent: '#F97316',
        softBg: '#FFF7ED',
        statusText: '自检拦截风险',
        reqId: '步骤 02 · COSMIC',
        summary: '导入集团 41 列原表按倍率一键拆分 11 列 COSMIC 明细，自动拦截重复项与无依据凑行，支持单过程局部改写撤销。',
        metricLabel: '年化减扣测算',
        metricValue: '约 250 万元',
      },
      {
        id: 'skill',
        label: '迭代规则',
        accent: '#10B981',
        softBg: '#ECFDF5',
        statusText: '9/9 评测通过',
        reqId: '步骤 03 · Skill 进化',
        summary: '上传集团审核反馈压缩包（ZIP/RAR），程序自动解析被扣原因提炼新规则，经九项量化评测合格后再启用。',
        metricLabel: '架构底座',
        metricValue: 'Pi Agent · 零污染隔离',
      },
    ] as YanxuStage[],
  },

  projectInfra: {
    title: 'AIDN · IPTV · HCDN',
    badge: '算力降本 · 端边协同',
    positioning: '为业务团队提供统一入口，调用自有服务器和外部大模型。',
    pain: '敏感数据不能随意外发，重复问题消耗算力，各部门用量难核算。',
    value: '敏感请求留在本地，常见问答可复用结果，部门能查清每次调用的成本。',
    primaryDemoLabel: 'AIDN 控制台',
    primaryDemoUrl: 'https://llh888666.github.io/product-lab/aidn/',
    secondaryDemoLabel: 'IPTV 调度',
    secondaryDemoUrl: 'https://llh888666.github.io/product-lab/iptv/',
    modes: [
      {
        id: 'aidn-cache',
        label: '语义缓存',
        target: 'AIDN · 边缘缓存省算力',
        statusCode: '200 HIT',
        latency: '42 ms',
        note: '常见重复提问直接在边缘返回结果，不消耗 GPU；实时工单强制回源算最新数据。',
        accent: '#2563EB',
        image: './atlas/business-6.png',
        imageCaption: 'AIDN · 混合模型服务与成本核算',
        demoUrl: 'https://llh888666.github.io/product-lab/aidn/',
        demoLabel: '进入 AIDN 控制台',
      },
      {
        id: 'iptv-route',
        label: 'IPTV 回源',
        target: 'IPTV · 双厂商互备调度',
        statusCode: '302/403',
        latency: '16 s 生效',
        note: '统一华为与中兴两套存储回源，减少重复存片并提升 75% 理论容量，验证投入 3 人月缩至 1 人月。',
        accent: '#F97316',
        image: './atlas/business-7.png',
        imageCaption: '新疆移动 IPTV · 跨厂商内容调度',
        demoUrl: 'https://llh888666.github.io/product-lab/iptv/',
        demoLabel: '进入 IPTV 调度平台',
      },
      {
        id: 'hcdn-arch',
        label: 'HCDN 调度',
        target: 'HCDN · 闲置终端就近分发',
        statusCode: '327 Mbps',
        latency: '12.59 MB/s',
        note: '聚合家庭机顶盒闲置上行带宽就近传片分担大网流量，286 台试点终端累计分发 14.82 TB。',
        accent: '#10B981',
        image: './atlas/business-8.png',
        imageCaption: 'HCDN · 家庭终端就近分发',
        demoUrl: 'https://llh888666.github.io/product-lab/#projects',
        demoLabel: '查看 HCDN 完整案例',
      },
      {
        id: 'hcdn-guard',
        label: 'HCDN 安全',
        target: 'HCDN · 四重过载无感兜底',
        statusCode: 'CPU ≤4%',
        latency: '断联 ≤10s',
        note: '严格限制插件资源占用（CPU ≤4%、内存 ≤3%），超限或断联 10 秒内自动切回大网，看片零卡顿。',
        accent: '#2563EB',
        image: './atlas/business-9.png',
        imageCaption: 'HCDN · 终端接入与过载保护',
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
      highlights: 'GPA 88.4/100 · 4 项专利 · NVIDIA NCP · 阿里云 ACE · 雅思 6.5',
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
      { id: 'fastapi', label: 'FastAPI & 异步工程', category: 'eng' },
      { id: 'vue-react', label: 'Vue 3 / React 全栈', category: 'eng' },
      { id: 'agent', label: 'Pi Agent & MCP 工具编排', category: 'ai' },
      { id: 'rag', label: 'RAG 知识检索与溯源', category: 'ai' },
      { id: 'eval', label: '智能体评测与回归体系', category: 'ai' },
      { id: 'gateway', label: 'AI 网关与 GPU 算力路由', category: 'infra' },
      { id: 'token', label: '语义缓存与 Token 降本', category: 'infra' },
      { id: 'cdn', label: 'CDN / IPTV 边缘调度', category: 'infra' },
      { id: 'sdd', label: 'SDD 规格驱动交付', category: 'product' },
      { id: 'docker', label: '容器部署与高可用兜底', category: 'eng' },
    ] as SkillChip[],
  },

  connectTile: {
    title: '联系与在线演示',
    subtitle: '一键复制微信或直拨电话；所有在线系统均免密直达体验。',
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
    topics: ['AIOps 与三大中台落地', '研序与工作量 AI 治理', '算力降本与 AI 网关'],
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
      'NVIDIA NCP-AI Operations · 阿里云 ACE · 人工智能应用工程师（高级）· 人工智能算法工程师（高级）· 雅思 6.5',
    selectedProjects: [
      {
        name: '研序 · AI 研发效能与工作量治理平台（2026.10 至今 · 独立产品 / FDE 全栈）',
        summary:
          '定位：一站式「研发六步走 + EMOS/COSMIC 工作量送审」AI 原生工作台。痛点：验收原件易漏交、人工拆工作量表耗时且审核扣减率高。价值：极简三卡片直出合规送审包并自动吸收集团审核反馈升级规则，已审批次扣减率从约 10% 降至 5%（年化减扣约 250 万元）。',
        link: 'https://llh888666.github.io/product-lab/yanxu/',
      },
      {
        name: 'AIDN 与 AI Token 平台（2026.04 至今 · AI 产品架构师）',
        summary:
          '定位：统一纳管自有 GPU 与外部大模型的企业级路由和成本核算平台。痛点：多模型分散接入难控涉密出域、重复提问浪费算力。价值：常见问答边缘缓存秒答省 GPU、涉密任务留本地，按租户精准核算百万 Token 成本。',
        link: 'https://llh888666.github.io/product-lab/aidn/',
      },
      {
        name: '新疆移动 IPTV 边缘内容存储调度平台（2026.05 — 2026.06 · FDE）',
        summary:
          '定位：统一华为与中兴两套存储域的边缘回源与黑名单管控平台。痛点：跨厂商重复存片浪费容量、违规片源拦截慢。价值：副本从 7 份减至 4 份（同等容量理论多存 75% 片源），黑名单 16 秒全网生效，1 人月独立交付。',
        link: 'https://llh888666.github.io/product-lab/iptv/',
      },
      {
        name: '联通广东 · HCDN 家庭终端边缘分发平台（2024.10 — 2025.06 · 方案与产品落地）',
        summary:
          '定位：盘活家庭机顶盒闲置带宽的二级边缘内容分发网络。痛点：骨干大网高峰带宽成本高，端侧借算又怕影响家庭看片体验。价值：286 台试点终端累计分发 14.82 TB、峰值 327 Mbps，插件 CPU ≤4%、断联 10 秒内无感切回大网。',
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
