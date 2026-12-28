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
}

export interface ResumeFigure {
  code: string;
  title: string;
  subtitle: string;
  src: string;
  caption: string;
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
      text: '负责中国移动集团 CDN 智能运维与研发效能产品。围绕客户报障、节点运维和研发送审，设计智能体的工具权限、任务流程与验收标准。',
    },
    {
      label: '独立研发',
      text: '独立设计并开发研序，将需求、验收原件和工作量明细关联到同一条记录。用 Agent Harness 控制模型能读什么、能执行哪些操作，遇到证据冲突时交给人复核。',
    },
    {
      label: '现场交付与收益评估',
      text: '有后端开发和现场交付经验。能从客户访谈、需求规格和原型推进到接口联调与验收，也能按任务耗时、工作量扣减率和模型调用成本评估收益。',
    },
  ],

  portfolioBox: {
    title: '项目作品集与在线演示',
    domesticLabel: '国内（EdgeOne）',
    domesticUrl: 'https://lilihong.top',
    overseasLabel: '海外（GitHub Pages）',
    overseasUrl: 'https://llh888666.github.io/',
    description:
      '可在线体验研序研发工作台、AIDN 智算控制台和新疆 IPTV 调度平台，查看业务流程、系统架构与运行案例。',
  },

  workExperience: [
    {
      company: '卓望信息技术（北京）有限公司（中国移动旗下专业公司）',
      role: 'AI 产品经理｜中国移动集团 CDN 项目',
      period: '2026.04 - 至今',
      bullets: [
        {
          label: 'CDN 智能运维',
          text: '负责集团 CDN 智能运维产品规划和 AIOps 平台建设，覆盖客响派单、内容刷新与预热、5xx 故障分析、蓝鲸纳管等 8 个场景，接入微信、飞书、钉钉和移动办公。',
        },
        {
          label: '研发效能与模型服务',
          text: '按 SDD 流程编写需求规格，结合 AI 编程独立交付研序。负责 AI Token 平台设计，基于 Higress 和 GPUStack 规划模型路由、语义缓存与租户配额，测算 5 年投入产出。',
        },
        {
          label: '平台规划与版本管理',
          text: '规划数据服务、智能体评测和安全风控三大中台。协调集团和省公司需求，组织研发、测试和运维团队复盘失败案例，明确 Skill 的回归测试和发布条件。',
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
          text: '为智慧港口和交通集团设计大模型、智能体与知识检索方案，明确数据接入和算力部署方式。推进广东 HCDN 试点，286 台家庭终端累计分发 14.82 TB。',
        },
        {
          label: '商业转化与省级标准建设',
          text: '负责千万级广州政务云项目的概念验证（POC）方案和投标技术要求，推动广州卫宁云应用落地。支持全省 21 个地市的智算、CDN 和云市场业务，参与编制《智算（中心）技术标准》、3 项省级团体标准及产业白皮书。',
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
        '将日志查询、告警分析和派单接入 AIOps。客户在群里报障后，值班人员可在原会话跟进处理结果（图 1）。',
      bullets: [
        {
          label: 'AIOps 技能中枢与多渠道执行',
          text: '通过 MCP 对接 UMS 告警、DSS 日志、BPM 工单、蓝鲸 CMDB 和集中运管系统。将查数、排障、派单和生成报告封装成可复用的 Skill，高风险变更须人工确认，处理结果回传原会话。',
        },
        {
          label: '数据、评测与安全',
          text: '实时指标从 Doris 接口查询，排障建议通过 pgvector 混合检索关联手册原文。用历史工单构建评测集，对照工具参数和调用轨迹定位首次偏差。安全网关校验访问权限，用 Trace ID 关联每次调用。',
        },
      ],
      result:
        '8 个场景上线。客响自动派发 2,949 单，按每单节省 90 秒估算，减少约 73.7 小时人工操作。',
      demoLabel: '在线架构与方案',
      demoUrl: 'https://llh888666.github.io/product-lab/#projects',
    },
    {
      index: '02',
      title: '研序 · 基于 Pi Agent 的研发智能体中台',
      role: '独立产品负责人 / FDE 全栈开发',
      period: '2026.10 - 至今',
      background:
        '研发团队每季度要逐条核对需求、验收原件和工作量，漏交材料或重复填报都会影响审核。我独立设计开发研序，用同一套 Agent Harness 管理原件核查、工作量拆分和审核复盘（图 2）。',
      bullets: [
        {
          label: 'Agent Harness 与 Skill 调用',
          text: '通过 AgentRunner 统一调度。默认由 Python 匹配编号、校验字段和查重。启用 Pi Agent 后，智能体按任务选择原件核查、工作量拆分或审核归因 Skill，再调用获授权的 MCP 工具，核对返回结果并附上原文依据。',
        },
        {
          label: '任务恢复与人工复核',
          text: '后台任务使用持久队列和短期租约，默认并发 3 个任务，逐项保存检查点。设置迭代上限和重试间隔，异常转人工复核。用源文件指纹识别上游变更，分开保存模型草稿与人工修订，重跑时保留已确认的内容。11 个 MCP 工具按角色二次鉴权。',
        },
        {
          label: '送审前校验',
          text: '分析 6 份集团审核包中的 279 条需求、16,457 行明细，整理出 C01–C16 共 16 项预审规则。将需求台账转为 EMOS 清单，再拆分 COSMIC 明细，检查单表、同批次和跨季度重复项。支持只改一条功能过程并随时撤销。',
        },
        {
          label: 'Skill 迭代与评测中台',
          text: '设计研序与评测中台的联动流程。把审核退回和人工改写的条目脱敏，标注预期结果，定位 Skill 选错、参数有误或规则遗漏。用二季度样本建基线，三季度迭代，四季度独立回测。用相同样本对比新旧版本，检查工具选择、参数准确性、误报和漏报。九项回归评测通过后人工确认、灰度发布，未通过则保留旧版，灰度异常时回退。',
        },
      ],
      result:
        '已审批次扣减率由约 10% 降至 5%。按年结算 5,000 万元测算，年化可减少扣减约 250 万元。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    },
    {
      index: '03',
      title: 'AIDN 智算网关与 AI Token 平台',
      role: 'AI 产品架构师',
      period: '2026.04 - 至今',
      background:
        '集团和省公司分散接入模型，数据外发和用量核算难统一。我负责设计模型网关和计量方案（图 3）。',
      bullets: [
        {
          label: '混合网关与边缘语义缓存降本',
          text: '用 Higress 统一接入 GPUStack 自有集群及 DeepSeek、Qwen 等外部模型。通过 Qwen3-Embedding-0.6B 和 llama.cpp 在 CDN 边缘匹配可复用的问答。实时工单绕过缓存，直接查询最新状态。',
        },
        {
          label: '合规分流与 ROI 财务测算',
          text: '先判断数据能否外发，敏感请求限定在本地，其他请求再按成本和时延选路。按租户设置额度，关联单卡吞吐、模型用量和费用，测算每百万 Token 成本及 5 年投资回报。',
        },
      ],
      result:
        '缓存命中时，边缘节点在 0.5–2 ms 内返回结果，无需调用 GPU 推理，单节点内存占用约 800 MB。各部门可按用量核对模型费用。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/aidn/',
    },
    {
      index: '04',
      title: '新疆移动 IPTV 统一内容存储调度平台',
      role: 'FDE（前线部署工程师）',
      period: '2026.05 - 2026.06',
      background:
        '针对华为和中兴片库重复存储的问题，设计跨厂商互备方案，利用现有设备验证统一调度（图 4）。',
      bullets: [
        {
          label: '调度设计与联调',
          text: '先统一回源调度，再逐步推进软硬件解耦和内容运营整合。独立开发 20 多个管控与排障页面，用 OpenResty 实现跨厂商调度，发布前通过 nginx -t 检查配置，完成现场联调与移交。',
        },
      ],
      result:
        '方案将每部片的副本从 7 份减至 4 份，按等大小测算，同等空间可多存约 75% 的片源。现场验证了华为 200 回源、中兴 302 跳转和黑名单 16 秒生效。验证平台原估 3 人月，实际投入 1 人月。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/iptv/',
    },
  ] as ResumeProject[],

  internships: [
    {
      company: '深信服科技股份有限公司',
      role: 'FDE / 解决方案实习｜星云训练营（长沙）',
      period: '2023.11 - 2024.05',
      bullets: [
        {
          label: '云网安全重构与托管云交付',
          text: '参与广东某高校“3+2+1”云网安全与灾备方案设计，用思科模拟器验证跨区访问策略。为中小企业定制并汇报方案 30 余次，客户满意度 95%，获新云计划优秀学员。',
        },
      ],
    },
    {
      company: '武汉金山云信息技术有限公司',
      role: '后端开发实习｜边缘云事业部-大数据边缘云计算平台（武汉）',
      period: '2023.06 - 2023.10',
      bullets: [
        {
          label: '高可用节点调度与自动化运维研发',
          text: '负责 CDN 成本告警与 TCP/IP、HTTP 排障。用 Java 实现过载节点自动摘除和负载回落后恢复，结合机器学习预测区域流量高峰，开发 Python/Shell 运维机器人并搭建 Grafana 看板。',
        },
      ],
    },
  ] as ResumeWork[],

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
      text: '熟悉 Pi Agent、MCP 工具编排和 RAG 混合检索。能设计上下文管理、最小权限、断点恢复和人工复核流程，结合规则、脚本和模型评分（LLM-as-a-Judge）开展回归评测。',
    },
    {
      label: '现场开发与交付',
      text: '使用 Python、FastAPI、Vue 3、React、Java、Shell、SQL 和 Docker 开发交付。熟悉 OpenResty、Nginx、Higress、GPUStack 及 HCDN 终端调度与过载保护。',
    },
    {
      label: '成本分析与运营商业务',
      text: '熟悉运营商研发六步走、COSMIC 工作量核算、集约化立项及招投标。能结合 Grafana 运行数据和模型账单，测算流量成本、Token 单价和投资回报。',
    },
    {
      label: '专业证书与语言能力',
      text: '阿里云 ACE、NVIDIA NCP-AI Operations、工信部高级人工智能应用/算法工程师、人工智能训练师（三级）、网络与信息安全管理员（三级）、三级网络工程师；雅思 6.5（流畅阅读英文论文与技术文档）、CET-4（547）、粤语。',
    },
  ],

  appendixPage1: [
    {
      code: '图 1',
      title: 'CDN 研发与智能运维 AI 产品架构全景图（对应项目 01）',
      subtitle: 'AIOps 平台 · 数据/评测/安全三大中台 · AI Token 底座',
      src: './images/diagram65.jpg',
      caption: 'AIOps 处理一线任务，数据中台提供指标与原文，评测中台验证版本效果，安全中台校验权限并保留操作记录。',
    },
    {
      code: '图 2',
      title: '研序 · Agent Harness 与 Skill 迭代设计（项目 02）',
      subtitle: 'Agent 调用 Skill · 评测中台验证 · 灰度发布',
      src: './images/yanxu-resume-harness.png',
      caption: '跨季查重漏检后，将错例送入评测中台。修订拆分 Skill 后，验证重复项能否拦截、正常项能否通过。',
    },
  ] as ResumeFigure[],

  appendixPage2: [
    {
      code: '图 3',
      title: 'AI Token 平台 · 混合模型服务架构（对应项目 03）',
      subtitle: 'Higress 统一网关 · GPUStack 自有集群 · 第三方模型 · 边缘语义缓存与计量',
      src: './images/diagram66.jpg',
      caption: '先按数据权限选择可用模型，再按成本和时延分配请求。常见问答可复用缓存，实时工单直接查询源系统。',
    },
    {
      code: '图 4',
      title: '新疆移动 IPTV 内容存储调度系统方案与价值（对应项目 04）',
      subtitle: '跨厂商互备 · 7 份副本减至 4 份 · 理论片量增加 75%',
      src: './images/diagram67.png',
      caption: '优先从同厂商片库取片，异常时切换至备用片库。验证平台由一人用 1 个月完成，现场联调覆盖主备切换与禁播。',
    },
  ] as ResumeFigure[],
};
