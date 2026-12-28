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
    headline: 'AI 产品经理（Agent Harness / 智能体中台 / FDE 全栈交付与云网一体化）',
    phone: '13302583629',
    wechat: 'xh40466',
    email: '13302583629@163.com',
    educationShort: '中国地质大学（武汉）211 · 信息管理与信息系统',
    photo: './images/profile.png',
  },

  summary: [
    {
      label: '复合技术与 AI 产品背景',
      text: '深耕 AI 智能体平台、Agent Harness 工程治理、CDN/HCDN 与算力网关领域，持 NVIDIA NCP-AI Operations、阿里云 ACE、工信部高级人工智能应用/算法工程师认证。',
    },
    {
      label: 'Agent 中台与 FDE 全栈交付',
      text: '兼具后端开发与前线部署（FDE）背景，基于 Pi Agent 架构落地控制平面解耦、持久队列与九项量化评测进化闭环；具备 SDD 规格驱动、MCP 工具编排与独立全栈 MVP 交付能力。',
    },
    {
      label: '三大中台与运营商商业落地',
      text: '主导 AI 数据/评测/安全风控三大中台及 Token 商业变现，熟悉运营商内部流程（研发六步走、COSMIC 核算、集约化立项与招投标），擅长将复杂 AI 能力转化为可量化业务价值。',
    },
  ],

  portfolioBox: {
    title: '个人作品集与免密在线业务系统',
    domesticLabel: '国内（EdgeOne）',
    domesticUrl: 'https://lilihong.top',
    overseasLabel: '海外（GitHub Pages）',
    overseasUrl: 'https://llh888666.github.io/',
    description:
      '个人网站集中展示我主导设计的「一平台、三中台」架构图谱及研序（Pi Agent 极简三卡片工作台）、AIDN 智算控制台、新疆 IPTV 调度平台三套 GitHub 同源免密可交互原型，完整呈现从痛点拆解到全栈落地的端到端交付能力。',
  },

  workExperience: [
    {
      company: '卓望信息技术（北京）有限公司（中国移动旗下专业公司）',
      role: 'AI 产品经理｜中国移动集团 CDN 项目',
      period: '2026.04 - 至今',
      bullets: [
        {
          label: 'AIOps 与智能体矩阵落地',
          text: '主导集团 CDN/HCDN 领域 AI 产品规划与 AIOps 平台建设，基于 Agent、MCP、Skill 与 RAG 构建覆盖客响派单、刷新预热、5xx 根因分析、蓝鲸纳管等 8 大场景的智能体矩阵，打通微信/飞书/钉钉/移动办公多渠道。',
        },
        {
          label: 'Pi Agent 研序中台与 Token 底座',
          text: '通过 SDD 与 Vibe Coding 从 0 到 1 独立全栈交付研序 AI 研发效能与 Agent 治理中台；负责 Higress + GPUStack 企业级 AI Token 平台架构，统筹混合模型路由、边缘语义缓存、租户配额与 5 年 ROI 测算。',
        },
        {
          label: '三大中台与协同运营',
          text: '规划集团 AI 数据服务、智能体评测及安全风控审计三大中台，建立 Skill 运营迭代、Bad Case 回流与 Harness 自动化回归体系；统筹集团及省公司需求，联动产研测运闭环交付。',
        },
      ],
    },
    {
      company: '联通（广东）产业互联网有限公司',
      role: 'AI 解决方案架构师｜算力事业部',
      period: '2024.07 - 2026.04',
      bullets: [
        {
          label: 'AI 方案与 HCDN 边缘分发落地',
          text: '面向企业 AI 落地难、算力与带宽成本高痛点，主导大模型、智能体、RAG 及云网一体化智算方案设计；推动智慧港口、交通集团 AI 治理与广东 HCDN 家庭终端边缘分发试点（286 台终端分发 14.82 TB）。',
        },
        {
          label: '商业转化与省级标准建设',
          text: '主导千万级广州政务云项目 POC 编制与控标，推动广州卫宁云+应用落地；赋能全省 21 地市 AI 智算/CDN/云市场，联合编制《智算（中心）技术标准》及 3 项省级团标并发布产业白皮书。',
        },
      ],
    },
  ] as ResumeWork[],

  coreProjects: [
    {
      index: '01',
      title: '中国移动集团 CDN 智能运维与 AI 产品平台（「一平台、三中台」）',
      role: 'AI 产品经理',
      period: '2026.04 - 至今',
      background:
        '定位与痛点：针对 CDN 一线运维依赖人工、群聊/监控/工单系统分散、AI 重复建设与安全不可控痛点，统筹规划「AIOps 智能体平台 + 数据/评测/安全三大中台 + AI Token 底座」协同体系（见附图 1）。',
      bullets: [
        {
          label: 'AIOps 技能中枢与多渠道执行',
          text: '以 Agent/MCP/Skill 对接 UMS、DSS、BPM、蓝鲸 CMDB 与集中运管，将查询、分析、执行、报告封装为标准技能，覆盖客响助理、运维助手与经营分析 8 大场景；高危配置变更设人工确认边界，结果自动回传原会话。',
        },
        {
          label: '三大中台职责边界与闭环协同',
          text: '数据服务中台拆分「实时指标查 Doris 接口 + 排障经验走 pgvector 混合检索（RAG）」，杜绝大模型编造指标；评测中台沉淀工单 Golden Set，以规则+语义+轨迹对比标出最早偏差点；安全风控中台落地统一网关越权拦截与 Trace ID 全链路审计回放。',
        },
      ],
      result:
        '核心业务价值：8 大核心运维场景上线并跑通「数据回流—样本评测—安全发布」闭环；其中客响派单场景自动派发 2,949 单（按约 1.5 分钟/单折算节省 73.7 小时），刷新预热、5xx 根因分析与蓝鲸纳管实现标准化自动排查与跨系统联动。',
      demoLabel: '在线架构与方案',
      demoUrl: 'https://llh888666.github.io/product-lab/#projects',
    },
    {
      index: '02',
      title: '研序 · 基于 Pi Agent 的 AI 研发效能与 Agent 治理中台',
      role: '独立产品负责人 / FDE 全栈开发',
      period: '2026.10 - 至今',
      background:
        '定位与痛点：围绕中国移动“研发六步走”（类 IPD 门禁）与季度 EMOS/COSMIC 工作量核算，解决需求与验收原件脱节、人工拆表重复/凑行导致历史核减率高（约 10%）及审核教训难沉淀痛点，采用 SDD + GitHub Spec Kit 独立全栈构建极简三卡片 AI 原生中台（Vue 3 + FastAPI + MCP，见附图 2）。',
      bullets: [
        {
          label: 'Harness 控制平面与双轨执行器解耦',
          text: '将确定性控制平面（0 Token、零幻觉）与模型语义推理层彻底解耦，遵循最小权限边界（模型仅输出候选与原文引证，绝不直连数据库或裸附件）；抽象双轨 AgentRunner 协议，先对内网门户执行 Gate-0 tool_calls 探针，首期默认 Python 确定性底座并支持无缝热插拔切换 Pi Agent Runner（Agent Loop + Skill 热挂载）。',
        },
        {
          label: '持久执行、状态容错与上下文防漂移',
          text: '构建同容器独立托管子进程持久队列 + 短事务租约（Lease）+ 逐项检查点（Checkpoint 断点续跑），默认并发上限 3 并支持动态降载与 release38 台账缓存零污染隔离；通过最大迭代、指数重试与 HITL 人工确认防死循环，用 source_fingerprint 感知上游变更并分离 ai_payload / manual_overrides，绝不静默覆盖人工修订。',
        },
        {
          label: '确定性门禁与极简三卡片业务闭环',
          text: '基于 6 份真实集团审核包（279 需求、16,457 行数据）实证沉淀 C01–C16 预审清单、合法三型免阻断（治理 X 归零率 73.3% 凑行顽疾）与单表/同批/跨季三层查重；前端收敛为单一侧栏极简三卡片（① 现有需求出 EMOS → ② 集团 41 列原表按 AO 倍率出 COSMIC → ③ 传审核包迭代 Skill），支持三轮自动整改与单过程局部调整撤销。',
        },
        {
          label: '评测驱动进化闭环与 MCP 权限收口',
          text: '离线解码 21WA/30WA ZIP/RAR4/RAR5 审核包（三色+CFP+CMDI 批注锚点+系数表）归因提炼候选 Skill，严格按时间切分独立留出验证集防数据泄露（Q2 初始化/Q3 迭代/Q4 留出回测）；经九项量化自动评测门禁（格式/隔离 100% 通过、历史关键错零复现）后支持首两季灰度一键确认/稳定后全自动发布与异常原子秒级回退；对外开放无状态 MCP（11 白名单工具）强制 role ∈ {pm, admin} 二次鉴权。',
        },
      ],
      result:
        '核心业务价值：研发核查从“文件级”跃升为“需求级”，送审实现事前拦错与审核反馈自动迭代；已审批次核查扣减率由历史约 10% 压降至 5%，按年结算 5,000 万元测算，年化减少扣减约 250 万元（等同净利润贡献）。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/yanxu/',
    },
    {
      index: '03',
      title: '卓望一体化 AI Token 平台 / 集团 AIDN 智算网关架构设计',
      role: 'AI 产品架构师',
      period: '2026.04 - 至今',
      background:
        '定位与痛点：面向省公司与集团业务，解决多源模型分散接入、重复提问白耗 GPU 算力、涉密数据出域风险与部门算力预算黑盒问题，主导设计一体化 AI Token 网关平台（见附图 3）。',
      bullets: [
        {
          label: '混合网关与边缘语义缓存降本',
          text: '基于 Higress 统一纳管 GPUStack 自有集群与 DeepSeek/Qwen 等第三方模型 API；复用 CDN 边缘节点对流式与非流式协议分治，结合轻量化语义缓存（Qwen3-Embedding-0.6B + llama.cpp）实现重复问答 0.5–2ms 零 GPU 返回，实时工单强制回源防脏读。',
        },
        {
          label: '合规分流与 ROI 财务测算',
          text: '设计「数据出域判定优先」路由（涉密锁定本地 GPU、非涉密按成本/时延分流并自动 Fallback）与租户配额审计；沉淀多维成本看板与《Token 工厂技术与财务测算模型》，打通单卡吞吐、百万 Token 成本与 5 年 ROI 测算。',
        },
      ],
      result:
        '核心业务价值：完成 0-1 顶层架构与“标品 + 定制”商业包装；重复请求边缘缓存 0.5–2ms 零 GPU 响应（单节点内存约 800MB），支撑集团与省公司集约化算力降本与可算账运营。',
      demoLabel: '免密在线体验',
      demoUrl: 'https://llh888666.github.io/product-lab/aidn/',
    },
    {
      index: '04',
      title: '新疆移动 IPTV 边缘内容存储调度平台（FDE 快速交付）',
      role: 'FDE（前线部署工程师）',
      period: '2026.05 - 2026.06',
      background:
        '定位与痛点：穿透客户“华为/中兴双域运维繁琐、扩容预算紧”的表层诉求，定位双域 7 副本冗余与软硬一体无法利旧痛点，输出三阶融合存储方案并独立极速交付一期验证平台（见附图 4）。',
      bullets: [
        {
          label: '控转分离与单人极速交付',
          text: '规划「协同调度降副本 → 软硬解耦 → 统一内容运营」三阶路径，前置控转分离与 nginx -t 校验防误配断播；单人 1 人月（传统评估 3 人月）独立交付 20+ 管控排障页面与 OpenResty 调度编排，完成现场双域联调移交。',
        },
      ],
      result:
        '核心业务价值：零改造存量存储将双域副本由 7 份降至 4 份（华为 3→2、中兴 4→2），同等容量理论片量提升 75%；实测华为 200 回源、中兴 302 跳转、黑名单 16 秒全网 403 拦截；交付人力由 3 人月压至 1 人月（人效 3 倍）。',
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
          text: '参与广东某高校“3+2+1”安全等保与托管云架构重构（统一安全、业务与存储灾备），使用思科模拟器搭建分区分域拓扑验证跨区策略与连通性；运用 FABE/WHWP 面向 SMB 客户输出 30+ 次定制方案汇报，满意度 95%，获新云计划优秀学员。',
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
          text: '负责 CDN 调度成本告警与 TCP/IP、HTTP 排障；用 Java 实现节点流量监测与 QPS 超阈值自动摘除/回落回滚策略；结合机器学习预测分区域高峰流量，编写 Python/Shell 运维机器人并搭建 Grafana 带宽与负载监控看板。',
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
      text: '深谙 Pi Agent Harness 工程方法（控制平面与推理层解耦、最小权限工具代理、持久队列与检查点容错、上下文防漂移、独立留出集防数据泄露、规则+脚本+LLM-as-a-Judge 九项自动化回归与灰度原子回退），熟悉 MCP、RAG 混合检索与 Skill 全生命周期运营。',
    },
    {
      label: 'FDE 现场开发与云网底座',
      text: '具备后端研发与一线全栈交付能力，熟练使用 Python（FastAPI/asyncio）、Vue 3 / React、Java、Shell、SQL、OpenResty/Nginx 与 Docker；具备 HCDN 家庭终端分发（二级调度与四重过载保护）、AI 算力网关（Higress + GPUStack）与分区分域拓扑规划经验。',
    },
    {
      label: '数据分析、商业变现与运营商流程',
      text: '具备 AI 驱动数据分析（大模型归因 + 机器学习流量预测 + Grafana 监控建模）与商业变现能力（Token 成本与 5 年 ROI 测算、“标品+定制”定价、POC 控标）；熟悉运营商研发六步走/IPD 门禁、COSMIC 核算及集约化招投标流程。',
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
      caption: '统筹一平台三中台分工：AIOps 承接 8 大场景执行，数据/评测/安全中台分别保障可信供给、质量回归与全链路审计。',
    },
    {
      code: '图 2',
      title: '研序平台 · 基于 Pi Agent Harness 的 AI 原生研发与工作量架构（对应项目 02）',
      subtitle: '控制平面解耦 · 双轨 AgentRunner · C01–C16 确定性门禁 · 九项评测闭环',
      src: './images/yanxu-arch.svg',
      caption: '展示程序管硬规则 + AI 管语义拆解的双轨执行边界、独立子进程持久队列、四合一反馈解码与灰度回退机制。',
    },
  ] as ResumeFigure[],

  appendixPage2: [
    {
      code: '图 3',
      title: 'AI Token 平台 · 混合模型服务架构（对应项目 03）',
      subtitle: 'Higress 统一网关 · GPUStack 自有集群 · 第三方模型 · 边缘语义缓存与计量',
      src: './images/diagram66.jpg',
      caption: '数据出域判定优先路由、边缘轻量化语义缓存（0.5–2ms 零 GPU 返回）与按租户百万 Token 成本对账。',
    },
    {
      code: '图 4',
      title: '新疆移动 IPTV 内容存储调度系统方案与价值（对应项目 04）',
      subtitle: '控转分离 · 双域互备降副本（7 份 → 4 份，存储利用率 +75%）',
      src: './images/diagram67.png',
      caption: '零改造存量存储实现华为/中兴跨厂商互备、16 秒黑名单全网拦截，FDE 单人 1 人月独立交付验证（替代原 3 人月评估）。',
    },
  ] as ResumeFigure[],
};
