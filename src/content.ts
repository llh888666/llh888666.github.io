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
      '目前在卓望负责中国移动集团 CDN 智能运维平台（AIOps）及数据、评测、安全三大中台的产品规划与落地，同时推进研序、AIDN 等 AI 业务系统交付。',
      '熟悉从需求拆解到前线编码联调的完整链路（FastAPI · Vue 3 · MCP · Higress · OpenResty），下方研序、AIDN、IPTV 三套系统均与 GitHub 仓库同源、免密直达。',
    ],
    primaryCta: '预约 20 分钟交流',
    copyEmailCta: '复制邮箱',
    copiedEmailCta: '已复制邮箱',
    heroMetrics: [
      {
        tag: '01 · 售前交付',
        accent: '#2563EB',
        title: '售前方案与生态沟通',
        desc: '曾任售前与生态合作岗位，擅长客户痛点穿透、方案宣讲与千万级 POC 控标（30+ 次汇报满意度 95%）。',
      },
      {
        tag: '02 · 全栈开发',
        accent: '#07685F',
        title: '前线全栈与极速交付',
        desc: '熟悉 FastAPI / Vue 3 / MCP 与边缘调度，能独立写规格、编代码并现场联调（IPTV 验证 3 → 1 人月）。',
      },
      {
        tag: '03 · 智能体评测',
        accent: '#7C3AED',
        title: 'Agent 评测与问题定位',
        desc: '基于 Harness 隔离回放、轨迹归因与版本 Diff 定位智能体偏差并验证修复（研序扣减率 10% → 5%）。',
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
    title: '在线业务系统体验区',
    badge: '免密直达 · 无需登录',
    subtitle: '从一条研发需求、一次模型调用或一次跨厂商回源开始，直接操作三套真实原型。',
    atlasLabel: '7 大项目与 16 张架构图谱',
    atlasUrl: 'https://llh888666.github.io/product-lab/#portfolio',
    items: [
      {
        id: 'yanxu',
        title: '研序 · 研发智能体中台',
        metric: 'Pi Agent · 扣减 10% → 5%',
        accent: '#07685F',
        positioning: '基于 Pi Agent 的研发智能体中台，覆盖原件核查、EMOS 申报、COSMIC 拆分与审核复盘。',
        pain: '跨月跨需求原件易漏交错归，工作量易重复填报，审核退回后难追根因。',
        value: '每条建议可回原件核对，证据冲突即暂停交人工处理，已审批次扣减率由约 10% 降至 5%。',
        ctaLabel: '进入研序工作台',
        tags: ['三类 Skill', 'MCP 权限', '评测灰度发布'],
        href: 'https://llh888666.github.io/product-lab/yanxu/',
      },
      {
        id: 'aidn',
        title: 'AIDN · 智算与模型网关控制台',
        metric: '16 模块 · 语义缓存省算力',
        accent: '#2563EB',
        positioning: '统一纳管自有 GPU 与外部大模型的企业级路由、缓存与成本核算平台。',
        pain: '敏感业务数据不能外发，重复问答浪费显卡算力，各部门用量与费用难对账。',
        value: '涉密请求留在本地，常见问答边缘语义缓存直返，按租户查清百万 Token 成本。',
        ctaLabel: '进入 AIDN 控制台',
        tags: ['内外模型分流', '边缘语义缓存', '租户成本核算'],
        href: 'https://llh888666.github.io/product-lab/aidn/',
      },
      {
        id: 'iptv',
        title: '新疆移动 IPTV 内容调度平台',
        metric: '跨厂商互备 · 3 → 1 人月',
        accent: '#F97316',
        positioning: '让华为与中兴两套视频存储库互为备份，统一回源选路与黑名单管控。',
        pain: '两套系统分别存片占用空间，一侧故障靠人工切流，违规片源拦截慢。',
        value: '副本从 7 份减至 4 份（同等空间理论多存 75% 片源），黑名单 16 秒全网生效。',
        ctaLabel: '进入 IPTV 调度平台',
        tags: ['双厂商互备调度', '黑名单 16s 拦截', '理论多存 75% 片源'],
        href: 'https://llh888666.github.io/product-lab/iptv/',
      },
    ],
  },

  platformAtlas: {
    title: '中国移动集团 CDN ·「一平台、三中台」架构全景',
    badge: '定位 · 痛点 · 价值 · 点击看大图',
    subtitle: '以 AIOps 承接一线运维执行，用数据、评测、安全三大中台分别解决“数据真不真、回答好不好、调用安不安全”。',
    detailLabel: '全部 7 大项目与详细复盘',
    detailUrl: 'https://llh888666.github.io/product-lab/#projects',
    pillars: [
      {
        id: 'aiops',
        shortTitle: 'AIOps 平台',
        roleTag: '一平台 · 执行',
        title: 'AIOps · 客户响应、运维与运营分析',
        stackBadge: 'Skill Hub · 客响 / 运维 / 运营',
        accent: '#2563EB',
        image: './atlas/business-1.png',
        imageCaption: 'AIOps · CDN 智能运维全景',
        mechanism: '意图识别 · Skill 编排 · 人工接管 — 区分缓存刷新与源站排障，缺参追问，执行后按任务号回查。',
        positioning: '让客服、运维和运营人员在同一处查问题、派工单、看结果。',
        pain: '报障在群里，告警和工单分散在不同系统，值班人员反复抄录切换。',
        value: '客响自动派单 2,949 单，按每单 90 秒估算节省约 73.7 小时。',
        synergyNote: '承接一线任务运行；实时指标与手册来自数据中台，调用经安全网关校验，结果回流评测中台优化。',
      },
      {
        id: 'data',
        shortTitle: '数据服务中台',
        roleTag: '数据供给',
        title: 'CDN 智能体数据服务中台',
        stackBadge: '湖仓查数 · 手册混合检索',
        accent: '#07685F',
        image: './atlas/business-2.png',
        imageCaption: '数据服务中台 · 指标与知识检索',
        mechanism: '双通道分工 · 引用溯源 — 实时数字查 Doris 湖仓接口，排障经验检索授权手册并附带时段与版本出处。',
        positioning: '为运维助手提供实时指标和有原文出处的排障建议。',
        pain: '现网日志量大、手册多版并存，同一问题常查到不同口径的答案。',
        value: '值班人员可核对统计时段、口径与手册原文，避免大模型编造数字。',
        synergyNote: '解决“AI 有没有可信数据可用”，同时为评测中台提供标准指标与原文证据基线。',
      },
      {
        id: 'eval',
        shortTitle: '智能体评测中台',
        roleTag: '质量评测',
        title: 'CDN 智能体评测中台',
        stackBadge: 'Golden Set · 版本 Diff',
        accent: '#7C3AED',
        image: './atlas/business-3.png',
        imageCaption: '评测中台 · 运维助手版本对比',
        mechanism: '离线回放 · 轨迹归因 · 版本回归 — 固定样本与工具环境，逐步比对工具选择、参数与结论，定位最早偏差点。',
        positioning: '用同一批真实工单对比两个版本的回答质量和执行过程。',
        pain: '改好一个场景可能带坏其他场景，靠人工抽查很难及时发现。',
        value: '研发直接定位第一处出错步骤，产品依据失败案例决定能否放行上线。',
        synergyNote: '解决“AI 做得好不好”，将评测发现的知识缺口反哺数据服务中台补齐。',
      },
      {
        id: 'risk',
        shortTitle: '安全风控与审计',
        roleTag: '安全溯源',
        title: '集团 AI 安全风控与全链路审计中台',
        stackBadge: '统一安全网关 · Trace ID',
        accent: '#D97706',
        image: './atlas/business-4.png',
        imageCaption: '安全风控中台 · 调用管控与审计',
        mechanism: '最小权限 · 敏感分级 · 脱敏审计 — 把身份、资源范围与读写权限落实到每次工具调用，凭唯一 Trace ID 还原链路。',
        positioning: '统一检查谁能查数据、谁能改配置、哪些内容允许发给外部模型。',
        pain: '多个助手分别接入业务系统，权限难统一，异常操作事后难追查。',
        value: '越权请求及时拦截，高危变更交人工审批，事后按 Trace ID 完整复查。',
        synergyNote: '解决“AI 能不能做、是否安全”，与评测中台共享脱敏记录，清晰分工安全合规与输出质量。',
      },
    ],
  },

  projectYanxu: {
    title: '研序 · 研发智能体中台',
    badge: 'Pi Agent Harness',
    positioning: '用同一套 Agent Harness 管控原件核查、工作量拆分与审核归因三类 Skill。',
    pain: '模型读得懂报告正文，但容易串需求版本，或把待核实材料直接当成已验收。',
    value: '缺件与冲突自动暂停转人工，审核退回包入评测中台九项回归后再灰度发布。',
    demoLabel: '进入研序工作台',
    demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    diagramSrc: './images/yanxu-resume-harness.png',
    diagramCaption: '研序 · Agent Harness 与三类 Skill 评测迭代架构',
    stages: [
      {
        id: 'emos',
        label: '三类 Skill',
        accent: '#2563EB',
        softBg: '#EFF6FF',
        statusText: '按任务选用 Skill',
        reqId: '01 · Skill Router',
        summary: 'Pi Agent 按任务选用原件核查、工作量拆分或审核归因 Skill，调用授权 MCP 工具并附原文依据。',
        metricLabel: '执行底座',
        metricValue: '11 白名单 MCP 工具',
      },
      {
        id: 'cosmic',
        label: '恢复与复核',
        accent: '#F97316',
        softBg: '#FFF7ED',
        statusText: '冲突暂停转人工',
        reqId: '02 · Checkpoint & HITL',
        summary: '持久队列 + 短期租约逐项保存检查点；源文件指纹感知上游变更，模型草稿与人工修订分离。',
        metricLabel: '隔离机制',
        metricValue: '并发 3 · 绝不覆盖人工',
      },
      {
        id: 'skill',
        label: '评测灰度',
        accent: '#10B981',
        softBg: '#ECFDF5',
        statusText: '九项回归后放行',
        reqId: '03 · Eval & Canary',
        summary: '审核退回错例送入评测中台标注归因，同批对比新旧版本误漏报，九项通过后人工确认灰度、异常回退。',
        metricLabel: '业务成效',
        metricValue: '扣减率 10% → 5%',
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
        summary: '负责集团 CDN「一平台三中台」架构与落地，交付 AIOps、研序与 AIDN。',
      },
      {
        period: '2024.07 — 2026.04',
        company: '联通（广东）产业互联网',
        role: 'AI 解决方案架构师',
        summary: '落地智慧港口、广州政务云与 HCDN 边缘分发试点，主导 3 项省级团标。',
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
