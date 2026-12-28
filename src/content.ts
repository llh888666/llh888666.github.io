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
      '负责中国移动集团 CDN 智能运维平台及数据、评测、安全三大中台的产品规划与落地。',
      '能独立写规格、编前后端（FastAPI · Vue 3 · MCP · 网关调度）并现场联调；研序、AIDN、IPTV 三套系统均免密可体验。',
    ],
    primaryCta: '预约 20 分钟交流',
    copyEmailCta: '复制邮箱',
    copiedEmailCta: '已复制邮箱',
    heroMetrics: [
      {
        tag: '01 · 售前交付',
        accent: '#2563EB',
        title: '售前方案与生态沟通',
        desc: '曾任售前与生态合作岗位，做过千万级 POC 控标与 30+ 次定制汇报（满意度 95%）。',
      },
      {
        tag: '02 · 全栈开发',
        accent: '#07685F',
        title: '前线全栈独立交付',
        desc: '用 FastAPI / Vue 3 / MCP 与 OpenResty 独立编码联调，IPTV 交付 3 → 1 人月。',
      },
      {
        tag: '03 · 智能体评测',
        accent: '#7C3AED',
        title: 'Agent 评测与定位',
        desc: '靠 Harness 隔离回放、轨迹归因与版本 Diff 定位偏差，研序扣减率 10% → 5%。',
      },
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
    title: '在线工作台免密体验',
    badge: '免登录直达',
    subtitle: '三套自研在线原型，点开即操作。',
    atlasLabel: '7 大项目与 16 张架构图',
    atlasUrl: 'https://llh888666.github.io/product-lab/#portfolio',
    items: [
      {
        id: 'yanxu',
        title: '研序 · 研发智能体中台',
        metric: '扣减率 10% → 5%',
        accent: '#07685F',
        positioning: '基于 Pi Agent 的研发效能中台，覆盖 EMOS 申报、COSMIC 拆分与审核复盘。',
        pain: '原件跨月易错归，工作量易重复。',
        value: '送审前拦截缺件与冲突，已审批次扣减率 10% 降至 5%。',
        ctaLabel: '进入研序工作台',
        tags: ['Pi Agent', 'Agent Harness', '人工复核'],
        href: 'https://llh888666.github.io/product-lab/yanxu/',
      },
      {
        id: 'aidn',
        title: 'AIDN · 智算与模型网关',
        metric: '语义缓存省算力',
        accent: '#2563EB',
        positioning: '统一调度自有 GPU 与外部模型，按租户核算 Token 用量与成本。',
        pain: '涉密难控、重复问答耗显卡。',
        value: '涉密请求留本地，常见问答边缘缓存直返，部门账目清晰。',
        ctaLabel: '进入 AIDN 控制台',
        tags: ['内外分流', '边缘缓存', '成本核算'],
        href: 'https://llh888666.github.io/product-lab/aidn/',
      },
      {
        id: 'iptv',
        title: '新疆移动 IPTV 调度平台',
        metric: '3 → 1 人月交付',
        accent: '#F97316',
        positioning: '华为与中兴双域视频库统一回源互备，黑名单 16 秒全网生效。',
        pain: '双厂商重复存片，故障靠人工切换。',
        value: '副本 7 份减至 4 份，同等空间理论多存 75% 片源。',
        ctaLabel: '进入 IPTV 调度',
        tags: ['双厂商互备', '16s 拦截', '理论 +75% 容量'],
        href: 'https://llh888666.github.io/product-lab/iptv/',
      },
    ],
  },

  platformAtlas: {
    title: '中国移动集团 CDN ·「一平台、三中台」',
    badge: '点击看大图',
    subtitle: 'AIOps 管执行；数据、评测、安全三中台分别管数据真不真、答得好不好、调得安不安全。',
    detailLabel: '全部项目与复盘',
    detailUrl: 'https://llh888666.github.io/product-lab/#projects',
    pillars: [
      {
        id: 'aiops',
        shortTitle: 'AIOps 平台',
        roleTag: '一平台 · 执行',
        title: 'AIOps · 客响、运维与经营分析',
        stackBadge: 'Skill Hub · 多场景编排',
        accent: '#2563EB',
        image: './atlas/business-1.png',
        imageCaption: 'AIOps · CDN 智能运维全景',
        positioning: '客服、运维与运营在同一入口查问题、派工单、看结果。',
        pain: '报障在群里，告警与工单分散，值班反复抄录。',
        value: '自动派单 2,949 单，按每单 90 秒算节省约 73.7 小时。',
        synergyNote: '承接一线任务执行，对接三大中台。',
      },
      {
        id: 'data',
        shortTitle: '数据服务中台',
        roleTag: '数据供给',
        title: 'CDN 智能体数据服务中台',
        stackBadge: '湖仓查数 · 手册检索',
        accent: '#07685F',
        image: './atlas/business-2.png',
        imageCaption: '数据服务中台 · 指标与知识检索',
        positioning: '实时数字查 Doris 湖仓接口，排障经验走 RAG 检索。',
        pain: '日志量大、手册多版，同一问题口径不一。',
        value: '返回指标时段、口径与原文出处，避免模型编造数字。',
        synergyNote: '为 AIOps 与评测中台提供可信数据基线。',
      },
      {
        id: 'eval',
        shortTitle: '智能体评测中台',
        roleTag: '质量评测',
        title: 'CDN 智能体评测中台',
        stackBadge: 'Golden Set · 版本 Diff',
        accent: '#7C3AED',
        image: './atlas/business-3.png',
        imageCaption: '评测中台 · 新旧版本回归对比',
        positioning: '用同一批真实工单对比新旧版本的回答与执行轨迹。',
        pain: '修好一个场景易引入回归，人工抽查难发现。',
        value: '直接标出最早出错步骤，失败案例支撑上线决策。',
        synergyNote: '发现的知识缺口反哺数据中台补齐。',
      },
      {
        id: 'risk',
        shortTitle: '安全风控与审计',
        roleTag: '安全溯源',
        title: '集团 AI 安全风控与审计中台',
        stackBadge: '统一网关 · Trace ID',
        accent: '#D97706',
        image: './atlas/business-4.png',
        imageCaption: '安全风控中台 · 调用管控与审计',
        positioning: '统一检查数据权限、外发边界与高危变更审批。',
        pain: '多助手分散接入，权限难控，异常难追查。',
        value: '越权即时拦截，高危动作人工审批，Trace ID 全链可查。',
        synergyNote: '与评测中台共享脱敏记录，分工安全与质量。',
      },
    ],
  },

  projectYanxu: {
    title: '研序 · 研发智能体中台',
    badge: 'Pi Agent Harness',
    positioning: '基于 Pi Agent 的研发效能中台，管原件核查、工作量拆分与审核复盘。',
    pain: '跨月跨需求原件易错归，工作量易重复填报。',
    value: '每条建议可回原件核对，已审批次扣减率 10% 降至 5%。',
    demoLabel: '进入研序工作台',
    demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    diagramSrc: './atlas/yanxu-harness.png',
    diagramCaption: '研序 · Pi Agent 与 Agent Harness 架构',
    stages: [
      {
        id: 'emos',
        label: '上下文',
        accent: '#2563EB',
        softBg: '#EFF6FF',
        statusText: '按需求限定证据',
        reqId: '01 · Context',
        summary: '按业务组、需求号和版本过滤原件，保留引用与冲突字段，防止串版本。',
        metricLabel: '适用场景',
        metricValue: '原件核查',
      },
      {
        id: 'cosmic',
        label: '执行循环',
        accent: '#F97316',
        softBg: '#FFF7ED',
        statusText: '规则与权限门禁',
        reqId: '02 · Agent Loop',
        summary: '程序管编号与权限，模型整理证据；遇冲突立即暂停，人工补证后再复核。',
        metricLabel: '停止条件',
        metricValue: '冲突转人工',
      },
      {
        id: 'skill',
        label: '结果评测',
        accent: '#10B981',
        softBg: '#ECFDF5',
        statusText: '退回包回归',
        reqId: '03 · Evaluation',
        summary: '审核退回包入回归集，按工具、参数、证据分步核对，定位最早偏差点。',
        metricLabel: '验证重点',
        metricValue: '防漏报 / 重复写入',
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
        summary: '负责集团 CDN「一平台三中台」、研序与 AIDN 规划交付。',
      },
      {
        period: '2024.07 — 2026.04',
        company: '联通（广东）产业互联网',
        role: 'AI 解决方案架构师',
        summary: '落地智慧港口、政务云与 HCDN 试点，主导 3 项省级团标。',
      },
      {
        period: '2023.11 — 2024.05',
        company: '深信服科技（实习）',
        role: 'FDE / 解决方案',
        summary: '交付高校“3+2+1”云网改造与托管云，30+ 次汇报满意度 95%。',
      },
      {
        period: '2023.06 — 2023.10',
        company: '武汉金山云（实习）',
        role: '后端开发 · 边缘云',
        summary: 'Java 过载摘除回滚、ML 流量预测、告警脚本与 Grafana 看板。',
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
    title: '联系与演示入口',
    subtitle: '微信 xh40466 · 电话 13302583629，在线系统均免密可体验。',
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
    topics: ['AIOps 与三大中台落地', '研序与 Agent Harness', '算力降本与 AI 网关'],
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
        name: '研序 · 基于 Pi Agent 的研发智能体中台（2026.10 至今 · 独立产品 / FDE 全栈）',
        summary:
          '基于 Pi Agent 设计研发智能体中台，将上下文管理、工具调用和人工复核用于原件核查、EMOS 申报和 COSMIC 工作量拆分。已审批次工作量扣减率由约 10% 降至 5%。',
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
