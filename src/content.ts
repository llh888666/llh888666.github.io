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
    subtitle: '三套系统均由个人 GitHub 仓库同源构建并脱敏部署，围绕「产品定位 · 解决痛点 · 核心业务价值」直接体验真实业务流程。',
    atlasLabel: '7 大项目与 10 张架构图谱',
    atlasUrl: 'https://llh888666.github.io/product-lab/#portfolio',
    items: [
      {
        id: 'yanxu',
        title: '研序 · AI 研发与工作量工作台',
        metric: '极简三卡片 · 扣减率 10%→5%',
        accent: '#07685F',
        positioning: '面向研发与产品团队的一站式「需求推进 + 工作量送审」AI 原生工作台。',
        pain: '需求与验收材料脱节易漏交，人工拆工作量表耗时且易被集团审核扣减。',
        value: '三步直出合规送审包并自动吸收审核反馈升级规则，已审批次扣减率 10% → 5%（年化减扣约 250 万）。',
        tags: ['现有需求出 EMOS', '集团表出 COSMIC', '审核包迭代 Skill'],
        href: 'https://llh888666.github.io/product-lab/yanxu/',
      },
      {
        id: 'aidn',
        title: 'AIDN · 智算与模型网关控制台',
        metric: '16 模块 · 语义缓存省算力',
        accent: '#2563EB',
        positioning: '统一纳管自有 GPU 算力与外部大模型的企业级 AI 路由与成本核算平台。',
        pain: '多模型分散接入难以控制涉密数据出域，重复问答白耗昂贵算力且算不清部门账。',
        value: '常见问答边缘命中缓存省 GPU，涉密请求自动留在本地并按租户精准核算百万 Token 成本。',
        tags: ['内外模型分流', '边缘语义缓存', '租户成本核算'],
        href: 'https://llh888666.github.io/product-lab/aidn/',
      },
      {
        id: 'iptv',
        title: '新疆移动 IPTV 内容调度平台',
        metric: '跨厂商互备 · 3→1 人月交付',
        accent: '#F97316',
        positioning: '统一华为与中兴两套存储域的边缘回源调度与黑名单管控平台。',
        pain: '两家厂商各自存片造成大量重复存储，跨厂切换与违规片源下线全靠人工慢且易错。',
        value: '两域副本 7 份减至 4 份（同等容量可多存 75% 片源），黑名单 16 秒全网拦截，1 人月独立交付。',
        tags: ['双厂商互备调度', '黑名单 16s 拦截', '存储扩容 75%'],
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
        title: 'AIOps 智能运维平台（CDN 场景化技能中枢）',
        stackBadge: '技能编排 · 客响 / 运维 / 运营',
        accent: '#2563EB',
        image: './images/aiops-skill-hub.jpg',
        imageCaption: 'AIOps 平台 · 聚焦场景的 CDN Skill 智能体全景图',
        positioning: '把一线查日志、看告警、提工单、做报表等高频动作封装为标准“技能（Skill）”，统一支撑客响、运维与经营分析。',
        pain: '客户报障群、监控看板与工单系统彼此割裂，人员频繁切屏查数、手动派单，响应慢且重复劳动重。',
        value: 'AI 按场景自动拉指标、定位故障并联动派单，高危配置变更交由人工确认放行，显著压缩排查与响应耗时。',
        synergyNote: '负责一线任务运行；实时指标与经验来自数据中台，调用经安全网关校验，结果回流评测中台持续优化。',
      },
      {
        id: 'data',
        shortTitle: '数据服务中台',
        roleTag: '数据供给',
        title: 'CDN 智能体数据服务中台（实时报表 + 知识检索双通道）',
        stackBadge: '实时指标接口 · 知识库 RAG',
        accent: '#07685F',
        image: './images/data-platform-arch.svg',
        imageCaption: 'CDN 智能体数据服务中台 · 七层双通道总体架构图',
        positioning: '专门为智能体提供“准确数字”和“排障经验”的统一数据底座，拆分结构化指标与非结构化文档两条通道。',
        pain: '现网日志量极大，全交给大模型处理成本高且易编造错误指标；排障手册与案例分散，AI 查不全也说不清依据。',
        value: '遵循「实时数字直接查报表接口、排障经验用知识库检索（RAG）」，既杜绝 AI 瞎编数据，又让每条建议可溯源。',
        synergyNote: '解决“AI 有没有可信数据可用”，同时为评测中台提供标准指标与原文证据基线。',
      },
      {
        id: 'eval',
        shortTitle: '智能体评测中台',
        roleTag: '质量评测',
        title: 'CDN 智能体评测中台（上线后持续体检与回归验证）',
        stackBadge: '标准考题库 · 版本对比 Diff',
        accent: '#7C3AED',
        image: './images/eval-platform-arch.svg',
        imageCaption: 'CDN 智能体评测中台 · 双轨评测与四角色协同泳道架构图',
        positioning: '面向运维技能与知识问答的常态化“质量体检平台”，复用现网测试环境与审批流，不拖慢正常发版节奏。',
        pain: '智能体上线后效果波动或优化提示词引发旧能力退化时，过去只能人工抽检，难以定位究竟哪一步答偏了。',
        value: '把真实工单沉淀成标准考题库（Golden Set），结合规则校验与新旧版本对比标出最早偏差点，实现可量化持续提质。',
        synergyNote: '解决“AI 做得好不好”，并将发现的知识缺口反哺数据服务中台补齐文档。',
      },
      {
        id: 'risk',
        shortTitle: '安全风控与审计中台',
        roleTag: '安全溯源',
        title: '集团 AI 安全风控与全链路审计中台（安全门卫 + 黑匣子）',
        stackBadge: '统一安全网关 · 全链路追踪号',
        accent: '#D97706',
        image: './images/risk-audit-arch.svg',
        imageCaption: '集团 AI 安全风控与全链路审计中台 · 网关管控与 Trace 溯源架构图',
        positioning: 'AI 进入生产环境后的统一安全治理基础设施，覆盖模型、智能体、知识库与工具调用的事前管控与事后追责。',
        pain: '多智能体与外部模型接入后，存在越权查文档、敏感现网数据外泄、未经审批改配置及出事后查不清链路的隐患。',
        value: '统一网关拦截越权与敏感外发，每次请求生成唯一追踪号（Trace ID）还原全过程，让集团 AI 应用管得住、查得清。',
        synergyNote: '解决“AI 能不能做、是否安全”，与评测中台共享脱敏记录，清晰分工安全合规与输出质量。',
      },
    ],
  },

  projectYanxu: {
    title: '研序 · AI 研发工作台',
    badge: '扣减率 10% → 5%',
    positioning: '基于 Pi Agent 架构的 AI 原生研发与工作量治理平台（程序管硬规则、AI 管语义拆解与改写）。',
    pain: '交付原件漏交与工作量表凑行重复，导致集团季度审核扣减率偏高。',
    value: '极简三卡片一键出表预审，扣减率由约 10% 降至 5%（年化减扣约 250 万）。',
    demoLabel: '进入工作台',
    demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    diagramSrc: './images/yanxu-arch.svg',
    diagramCaption: '研序平台 · 基于 Pi Agent 的 AI 原生研发效能与工作量治理架构图',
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
    positioning: '覆盖 AI 算力路由（AIDN）、跨厂商存储调度（IPTV）与家庭机顶盒边缘分发（HCDN）的云网降本体系。',
    pain: '算力与带宽成本居高不下，多厂商存储重复建库，边缘节点缺乏过载兜底。',
    value: '算力缓存复用省 GPU、IPTV 存储扩容 75%、HCDN 盘活端侧闲置带宽并 10 秒自动回源。',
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
        image: './images/diagram66.jpg',
        imageCaption: 'AI Token 平台 · 混合模型服务架构',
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
        image: './images/diagram67.png',
        imageCaption: '新疆移动 IPTV 一期统一内容存储调度架构',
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
        image: './images/hcdn-arch.svg',
        imageCaption: 'HCDN 家庭终端边缘分发 · 两级调度与全链路解析架构',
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
      'NVIDIA NCP-AI Operations · 阿里云 ACP（通过 ACE 笔试）· 人工智能应用工程师（高级）· 人工智能算法工程师（高级）· 雅思 6.5',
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
          '定位：统一华为与中兴两套存储域的边缘回源与黑名单管控平台。痛点：跨厂商重复存片浪费容量、违规片源拦截慢。价值：副本从 7 份减至 4 份（同等容量多存 75% 片源），黑名单 16 秒全网生效，1 人月独立交付。',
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
