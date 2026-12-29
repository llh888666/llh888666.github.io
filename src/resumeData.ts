export interface ResumeBullet {
  label: string;
  text: string;
}

export interface ResumeWork {
  company: string;
  role: string;
  period: string;
  bullets: ResumeBullet[];
}

export interface ResumeProject {
  index: string;
  title: string;
  role: string;
  period: string;
  background: string;
  bullets: ResumeBullet[];
  result: string;
  demoLabel?: string;
  demoUrl?: string;
  extraLabel?: string;
  extraUrl?: string;
}

export interface ResumeFigure {
  code: string;
  title: string;
  subtitle: string;
  src: string;
  caption: string;
}

export interface ResumeMetricCard {
  value: string;
  label: string;
}

export const OPTIMIZED_RESUME = {
  header: {
    name: '李立宏',
    headline: 'AI 产品经理  |  智能体中台 · Agent Harness · 云网产品与现场交付',
    phone: '13302583629',
    wechat: 'xh40466',
    email: '13302583629@163.com',
    educationShort: '中国地质大学（武汉）211 · 信息管理与信息系统',
    photo: './images/profile.png',
  },

  summary: [
    {
      label: 'AI 产品经验',
      text: '负责中国移动集团 CDN 智能运维与研发效能产品，围绕客户报障、节点运维和研发送审，定义智能体的工具权限、执行流程与验收标准。',
    },
    {
      label: '独立研发',
      text: '独立设计并开发研序，将需求、验收原件与工作量明细关联到同一记录；通过 Agent Harness 约束模型读取范围与操作边界，证据冲突时交人工复核。',
    },
    {
      label: '现场交付与收益评估',
      text: '兼具后端开发和前线交付背景，能从客户访谈、需求规格和原型推进到接口联调与验收，并按任务耗时、工作量扣减率与模型成本核算业务收益。',
    },
  ],

  portfolioBox: {
    title: '项目作品集与在线演示',
    domesticLabel: '国内直连',
    domesticUrl: 'https://lilihong.top',
    overseasLabel: 'GitHub',
    overseasUrl: 'https://llh888666.github.io/',
    description:
      '免密在线体验研序研发工作台、AIDN 智算控制台与新疆 IPTV 调度平台，查看 16 张真实业务架构图与运行案例。',
  },

  workExperience: [
    {
      company: '卓望信息技术（北京）有限公司（中国移动旗下专业公司）',
      role: 'AI 产品经理｜中国移动集团 CDN 项目',
      period: '2026.04 - 至今',
      bullets: [
        {
          label: 'CDN 智能运维',
          text: '负责集团 CDN 智能运维产品规划和 AIOps 平台落地，覆盖客响派单、内容刷新与预热、5xx 故障分析、蓝鲸纳管等 8 个场景，打通微信、飞书、钉钉与移动办公。',
        },
        {
          label: '研发效能与模型服务',
          text: '按 SDD 规格驱动从 0 到 1 独立全栈交付研序；负责 AI Token 平台设计，基于 Higress 和 GPUStack 规划模型路由、边缘语义缓存与租户配额，测算 5 年投入产出。',
        },
        {
          label: '平台规划与版本管理',
          text: '规划数据服务、智能体评测和安全风控三大中台；协调集团和省公司需求，组织研发、测试与运维复盘失败案例，明确 Skill 回归测试与灰度发布条件。',
        },
      ],
    },
    {
      company: '联通（广东）产业互联网有限公司',
      role: 'AI 解决方案架构师｜算力事业部',
      period: '2024.07 - 2026.04',
      bullets: [
        {
          label: 'AI 方案与边缘分发',
          text: '为智慧港口和交通集团设计大模型、智能体与知识检索方案，明确数据接入与算力部署路径；推进广东 HCDN 边缘分发试点，286 台家庭终端累计分发 14.82 TB。',
        },
        {
          label: '政企控标与省级标准',
          text: '负责千万级广州政务云项目 POC 方案与投标技术要求，推动广州卫宁云应用落地；支撑广东 21 个地市智算、CDN 与云市场业务，参与编制《智算（中心）技术标准》、3 项省级团标及产业白皮书。',
        },
      ],
    },
  ] as ResumeWork[],

  internships: [
    {
      company: '深信服科技股份有限公司',
      role: 'FDE / 解决方案实习｜星云训练营（长沙）',
      period: '2023.11 - 2024.05',
      bullets: [
        {
          label: '云网安全重构与托管云交付',
          text: '参与广东某高校“3+2+1”云网安全与灾备方案设计，通过思科模拟器逐项验证跨区访问策略；为中小企业定制并汇报方案 30 余次，客户满意度 95%，获新云计划优秀学员。',
        },
      ],
    },
    {
      company: '武汉金山云信息技术有限公司',
      role: '后端开发实习｜边缘云事业部（武汉）',
      period: '2023.06 - 2023.10',
      bullets: [
        {
          label: '边缘节点过载调度与运维研发',
          text: '处理 CDN 成本告警与 TCP/IP、HTTP 排障；用 Java 实现过载节点自动摘除和负载回落后恢复，结合机器学习预测区域流量高峰，编写 Python/Shell 告警脚本并搭建 Grafana 看板。',
        },
      ],
    },
  ] as ResumeWork[],

  coreProjects: [
    {
      index: '01',
      title: '中国移动集团 CDN 智能运维平台',
      role: 'AI 产品经理',
      period: '2026.04 - 至今',
      background:
        '将日志查询、告警分析与工单派发接入 AIOps；客户在群里报障后，值班人员可在原会话持续跟进处理结果（图 1）。',
      bullets: [
        {
          label: 'AIOps 技能中枢与多渠道执行',
          text: '通过 MCP 对接 UMS 告警、DSS 日志、BPM 工单、蓝鲸 CMDB 与集中运管系统，将查数、排障、派单和报告封装成可复用 Skill；高风险变更须人工确认，处理结果回传原会话。',
        },
        {
          label: '数据、评测与安全分工',
          text: '实时指标查 Doris 接口，排障建议经 pgvector 混合检索关联手册原文；基于历史工单建评测集，对照工具参数与调用轨迹定位首次偏差；安全网关校验访问权限，凭 Trace ID 串联全链路审计。',
        },
      ],
      result:
        '8 个场景稳定上线；客响自动派发 2,949 单，按每单节省 90 秒估算，减少约 73.7 小时人工操作。',
      demoLabel: '在线架构与方案',
      demoUrl: 'https://llh888666.github.io/product-lab/#projects',
    },
    {
      index: '02',
      title: '研序 · 基于 Pi Agent 的研发智能体中台',
      role: '独立产品负责人 / FDE 全栈开发',
      period: '2026.10 - 至今',
      background:
        '研发团队每季度需逐条核对需求、验收原件与工作量，漏交材料或重复填报均会影响审核。我独立设计并开发研序，以同一套 Agent Harness 管控原件核查、工作量拆分与审核复盘（图 2）。',
      bullets: [
        {
          label: 'Agent Harness 与三类 Skill 调用',
          text: '由 AgentRunner 统一调度：默认通过 Python 匹配编号、校验字段并查重；启用 Pi Agent 后，智能体按任务选用原件核查、工作量拆分或审核归因 Skill，调用授权 MCP 工具并附原文依据。',
        },
        {
          label: '任务恢复与人工复核',
          text: '后台任务采用持久队列与短期租约，默认并发 3 个任务并逐项保存检查点；设迭代上限和重试间隔，异常转人工复核。以源文件指纹识别上游变更，隔离模型草稿与人工修订；11 个 MCP 工具按角色二次鉴权。',
        },
        {
          label: '送审前确定性校验',
          text: '拆解 6 份集团审核包（279 条需求、16,457 行明细），沉淀 C01–C16 共 16 项预审规则；从需求台账生成 EMOS 清单并拆分 COSMIC 明细，执行单表、同批次与跨季度查重，支持单条功能过程局部修改与撤销。',
        },
        {
          label: 'Skill 迭代与评测中台联动',
          text: '将审核退回与人工改写条目脱敏并标注预期结果，定位 Skill 选错、参数偏差或规则遗漏；按时间切分独立回测集（二季度建基线、三季度迭代、四季度留出验证），同批对比新旧版本的工具选择、参数准确性与误漏报，九项回归全部通过后经人工确认灰度发布，异常即时回退旧版。',
        },
      ],
      result:
        '已审批次扣减率由约 10% 降至 5%；按年结算 5,000 万元测算，年化可减少扣减约 250 万元。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
      extraLabel: '查看 Harness 执行案例',
      extraUrl: 'https://llh888666.github.io/product-lab/yanxu/harness/',
    },
    {
      index: '03',
      title: 'AIDN 智算网关与 AI Token 平台',
      role: 'AI 产品架构师',
      period: '2026.04 - 至今',
      background:
        '解决集团和省公司分散接入模型导致的数据出域难控、重复问答耗算力及部门账目不清问题，设计统一模型网关与计量方案（图 3）。',
      bullets: [
        {
          label: '混合网关与边缘语义缓存',
          text: '通过 Higress 统一纳管 GPUStack 自有集群与 DeepSeek、Qwen 等外部模型；在 CDN 边缘部署 Qwen3-Embedding-0.6B + llama.cpp 匹配可复用问答，实时工单绕过缓存直查源系统。',
        },
        {
          label: '合规分流与 5 年 ROI 测算',
          text: '先判定数据出域权限，敏感请求锁定本地算力，其余按成本与时延选路；按租户配额并关联单卡吞吐、调用量与账单，核算每百万 Token 成本与 5 年投资回报。',
        },
      ],
      result:
        '语义缓存命中时边缘 0.5–2 ms 返回结果，不消耗 GPU 推理（单节点内存约 800 MB），各部门按实际用量核对模型费用。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/aidn/',
    },
    {
      index: '04',
      title: '新疆移动 IPTV 统一内容存储调度平台',
      role: 'FDE（前线部署工程师）',
      period: '2026.05 - 2026.06',
      background:
        '针对华为与中兴片库重复存片问题，在不改造存量存储的前提下设计跨厂商互备调度并现场交付验证（图 4）。',
      bullets: [
        {
          label: '控转分离与单人联调交付',
          text: '规划“先统一回源调度，再软硬解耦与统一运营”路径；独立开发 20 余个管控排障页面，基于 OpenResty 实现跨厂商调度，发布前自动执行 nginx -t 校验并完成现场联调移交。',
        },
      ],
      result:
        '单片副本由 7 份减至 4 份，同等容量理论多存约 75% 片源；现场实测华为 200 回源、中兴 302 跳转、黑名单 16 秒生效；交付投入由原估 3 人月压至 1 人月。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/iptv/',
    },
  ] as ResumeProject[],

  education: {
    school: '中国地质大学（武汉）',
    tag: '211',
    major: '信息管理与信息系统（本科）',
    period: '2020.09 - 2024.06',
    gpa: '88.4 / 100',
    honors: '优秀毕业生、优秀论文、4 项实用新型专利',
    courses: '商业智能 BI、人工智能、SQL 数据库建设应用、Python、云计算与网络安全基础',
  },

  skills: [
    {
      label: 'Agent Harness 与评测治理',
      text: '熟悉 Pi Agent、MCP 工具编排与 RAG 混合检索；能设计上下文管理、最小权限、断点恢复和人工复核流程，结合规则、脚本与模型评分（LLM-as-a-Judge）做回归评测。',
    },
    {
      label: '现场开发与云网底座',
      text: '熟练使用 Python、FastAPI、Vue 3、React、Java、Shell、SQL 与 Docker 独立交付；熟悉 OpenResty、Nginx、Higress、GPUStack 及 HCDN 终端调度与过载保护。',
    },
    {
      label: '成本测算与运营商业务',
      text: '熟悉运营商研发六步走、COSMIC 工作量核算、集约化立项及招投标；能结合 Grafana 运行数据与模型账单，测算流量成本、Token 单价和投资回报。',
    },
    {
      label: '专业证书与语言',
      text: '阿里云 ACE、NVIDIA NCP-AI Operations、工信部高级人工智能应用/算法工程师、人工智能训练师（三级）、网络与信息安全管理员（三级）；雅思 6.5、CET-4（547）、粤语。',
    },
  ],

  appendixPage1: [
    {
      code: '图 1',
      title: 'CDN 研发与智能运维 AI 产品架构全景图（对应项目 01）',
      subtitle: 'AIOps 平台 · 数据 / 评测 / 安全三大中台 · AI Token 底座',
      src: './images/diagram65.jpg',
      caption: 'AIOps 承接一线运维任务，数据中台提供实时指标与原文依据，评测中台验证版本效果，安全中台校验权限并留存审计记录。',
    },
    {
      code: '图 2',
      title: '研序 · Agent Harness 与 Skill 迭代设计（对应项目 02）',
      subtitle: 'Agent 调用三类 Skill · 评测中台九项回归 · 人工确认灰度发布',
      src: './images/yanxu-resume-harness.png',
      caption: '跨季查重漏检后，将错例送入评测中台标注归因；修订工作量拆分 Skill 后同批验证重复项拦截率与正常项通过率，达标后灰度发布。',
    },
  ] as ResumeFigure[],

  appendixPage2: [
    {
      code: '图 3',
      title: 'AI Token 平台 · 混合模型服务架构（对应项目 03）',
      subtitle: 'Higress 统一网关 · GPUStack 自有集群 · 第三方模型 · 边缘语义缓存与计量',
      src: './images/diagram66.jpg',
      caption: '先按数据出域权限筛选可用模型，再按成本与时延路由；常见问答复用边缘语义缓存，实时工单直查源系统。',
    },
    {
      code: '图 4',
      title: '新疆移动 IPTV 内容存储调度方案与价值（对应项目 04）',
      subtitle: '华为/中兴跨厂商互备 · 7 份副本减至 4 份 · 理论片量增加 75%',
      src: './images/diagram67.png',
      caption: '同厂商片库优先回源，异常自动切至备用片库；验证平台单人 1 人月独立交付，现场实测主备切换与 16 秒黑名单禁播。',
    },
  ] as ResumeFigure[],

  iptvMetrics: [
    { value: '7 份 → 4 份', label: '单片存储副本' },
    { value: '约 42.9%', label: '同等片量下的理论空间节省' },
    { value: '约 75%', label: '同等空间下的理论片量增幅' },
  ] as ResumeMetricCard[],
  iptvMetricNote: '口径说明：按每份副本大小一致且未计入预留容量测算，实际可用空间取决于冗余策略与片源分布。',
};
