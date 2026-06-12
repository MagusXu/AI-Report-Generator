let reportTemplate = [
  { id: "intro", title: "一、行业介绍", level: 1 },
  { id: "market", title: "二、产业市场情况", level: 1 },
  { id: "risk", title: "三、行业风险分析", level: 1 },
  { id: "strategy", title: "四、业务拓展策略", level: 1 },
  { id: "appendix", title: "五、附件", level: 1 },
];

const defaultPrompts = {
  intro: "请以投行内部行业风险研究报告的语气，概述数据中心行业的定义、研究边界和本报告关注的核心问题。要求结构清晰、语气审慎，并指出资料口径限制。",
  "dc-category": "请根据参考资料，梳理数据中心的主要分类维度，包括用途、等级、部署形态、服务对象和算力类型，并说明各类型的商业含义。",
  chain: "请分析数据中心行业产业链，覆盖上游基础设施和设备、中游建设与运营、下游客户与应用场景，并识别关键议价环节。",
  model: "请说明数据中心常见运营模式，包括自建自用、批发型托管、零售型托管、云厂商定制和REITs相关模式，比较收入来源、成本结构和风险差异。",
  market: "请为产业市场情况章节写一段总述，说明全球与区域市场需要关注的需求驱动、供给约束、资本开支周期和监管差异。",
  "global-market": "请生成全球数据中心市场情况分析，覆盖需求来源、区域分布、头部运营商、AI算力拉动、能源瓶颈和资本开支变化。",
  "china-market": "请生成中国数据中心市场分析，覆盖东数西算、能耗指标、云厂商需求、价格竞争、供需错配和政策监管影响。",
  "hk-market": "请生成香港数据中心市场分析，关注跨境连接、金融客户、土地与电力约束、合规优势和与新加坡等市场的比较。",
  "sea-market": "请生成东南亚数据中心市场分析，覆盖新加坡、马来西亚、印尼、泰国等市场的需求、政策、土地电力、外资进入和风险。",
  risk: "请从投行风险研究角度，识别数据中心行业的主要风险：政策监管、能源与碳排、供需周期、融资成本、技术替代、客户集中度和地缘政治。",
  strategy: "请提出面向投行业务的业务拓展策略，包括潜在客户类型、融资与并购机会、风险筛选标准、区域优先级和后续尽调重点。",
  appendix: "请整理附件目录建议，包括关键指标口径、参考资料清单、市场规模表、公司样本池和风险评级说明。",
};

const templateCatalog = [
  {
    id: "dc-risk",
    industry: "数据中心",
    name: "行业风险研究报告",
    summary: "面向投行内部研究、风控和项目筛选的审慎分析模板，强调区域供需、能源约束和客户集中度。",
    chapters: [
      { id: "intro", title: "一、行业介绍", level: 1 },
      { id: "market", title: "二、产业市场情况", level: 1 },
      { id: "risk", title: "三、行业风险分析", level: 1 },
      { id: "strategy", title: "四、业务拓展策略", level: 1 },
      { id: "appendix", title: "五、附件", level: 1 },
    ],
  },
  {
    id: "dc-financing",
    industry: "数据中心",
    name: "融资可行性研究报告",
    summary: "用于判断项目融资、并购融资或资产证券化可行性，重点看现金流、资本开支和退出路径。",
    chapters: [
      { id: "dc-financing-overview", title: "一、项目与行业概览", level: 1 },
      { id: "dc-financing-demand", title: "二、需求与客户结构", level: 1 },
      { id: "dc-financing-cost", title: "三、建设成本与资本开支", level: 1 },
      { id: "dc-financing-cashflow", title: "四、现金流与融资偿付能力", level: 1 },
      { id: "dc-financing-risk", title: "五、主要风险与缓释措施", level: 1 },
      { id: "dc-financing-recommendation", title: "六、业务建议", level: 1 },
    ],
  },
  {
    id: "new-energy-risk",
    industry: "新能源",
    name: "新能源行业风险研究报告",
    summary: "覆盖政策、装机周期、电价机制、供应链价格波动与项目收益率敏感性。",
    chapters: [
      { id: "ne-overview", title: "一、行业介绍", level: 1 },
      { id: "ne-policy", title: "1. 政策与监管框架", level: 1 },
      { id: "ne-chain", title: "2. 产业链与成本结构", level: 1 },
      { id: "ne-market", title: "二、市场与竞争格局", level: 1 },
      { id: "ne-profit", title: "三、收益模型与敏感性", level: 1 },
      { id: "ne-risk", title: "四、行业风险分析", level: 1 },
      { id: "ne-strategy", title: "五、业务拓展策略", level: 1 },
    ],
  },
  {
    id: "new-energy-project",
    industry: "新能源",
    name: "新能源项目尽调模板",
    summary: "面向单个风光储项目或项目组合，突出资源条件、消纳、电价、工程进度和交易结构。",
    chapters: [
      { id: "ne-project-summary", title: "一、项目摘要", level: 1 },
      { id: "ne-project-resource", title: "二、资源条件与消纳能力", level: 1 },
      { id: "ne-project-tech", title: "三、技术方案与工程进度", level: 1 },
      { id: "ne-project-finance", title: "四、财务测算与关键假设", level: 1 },
      { id: "ne-project-risk", title: "五、风险清单与待核查事项", level: 1 },
    ],
  },
  {
    id: "semi-risk",
    industry: "半导体",
    name: "半导体行业风险研究报告",
    summary: "用于梳理周期、技术路线、国产替代、客户认证和资本开支波动对业务机会的影响。",
    chapters: [
      { id: "semi-overview", title: "一、行业介绍", level: 1 },
      { id: "semi-chain", title: "1. 产业链与核心环节", level: 1 },
      { id: "semi-tech", title: "2. 技术路线与壁垒", level: 1 },
      { id: "semi-market", title: "二、市场周期与竞争格局", level: 1 },
      { id: "semi-company", title: "三、重点公司与客户结构", level: 1 },
      { id: "semi-risk", title: "四、行业风险分析", level: 1 },
      { id: "semi-strategy", title: "五、业务拓展策略", level: 1 },
    ],
  },
  {
    id: "semi-company",
    industry: "半导体",
    name: "半导体企业研究模板",
    summary: "聚焦单一标的公司的产品线、客户认证、研发投入、产能利用率和融资需求。",
    chapters: [
      { id: "semi-company-profile", title: "一、公司与产品概览", level: 1 },
      { id: "semi-company-tech", title: "二、技术能力与研发投入", level: 1 },
      { id: "semi-company-client", title: "三、客户认证与订单结构", level: 1 },
      { id: "semi-company-finance", title: "四、财务表现与融资需求", level: 1 },
      { id: "semi-company-risk", title: "五、核心风险与业务判断", level: 1 },
    ],
  },
];

const sourceDocs = [
  { id: "S1", name: "2026 全球数据中心行业白皮书", type: "PDF", excerpt: "AI算力需求推动全球核心城市及周边区域的数据中心容量扩张。" },
  { id: "S2", name: "中国算力基础设施政策汇编", type: "DOCX", excerpt: "能耗指标、绿色电力和区域布局政策是项目落地的重要约束。" },
  { id: "S3", name: "亚太数据中心运营商样本池", type: "XLSX", excerpt: "样本运营商在香港、新加坡、马来西亚和印尼均有不同扩建节奏。" },
  { id: "S4", name: "主要云厂商资本开支跟踪", type: "CSV", excerpt: "头部云厂商资本开支仍是判断短期需求强度的领先指标。" },
];

const reportUsers = ["张三", "李四", "王五", "赵六", "钱七", "孙八"];
const currentUser = { name: "张三", role: "admin" };

const reports = [
  { id: "R2026061101", name: "数据中心行业风险研究报告", industry: "数据中心", year: "2026", language: "中文", initiator: "张三", createdAt: "2026-06-10 09:18", updatedAt: "2026-06-11 14:32", updatedBy: "李四", status: "draft", templateId: "dc-risk" },
  { id: "R2026061002", name: "香港数据中心融资可行性报告", industry: "数据中心", year: "2026", language: "中文", initiator: "李四", createdAt: "2026-06-09 16:40", updatedAt: "2026-06-11 10:05", updatedBy: "李四", status: "final", templateId: "dc-financing" },
  { id: "R2026060803", name: "半导体设备企业研究报告", industry: "半导体", year: "2026", language: "中文", initiator: "王五", createdAt: "2026-06-08 11:22", updatedAt: "2026-06-10 18:16", updatedBy: "钱七", status: "exported", templateId: "semi-company" },
  { id: "R2026060504", name: "新能源项目组合尽调报告", industry: "新能源", year: "2026", language: "中文", initiator: "赵六", createdAt: "2026-06-05 15:08", updatedAt: "2026-06-10 09:44", updatedBy: "赵六", status: "draft", templateId: "new-energy-project" },
  { id: "R2026060305", name: "东南亚数据中心市场研究报告", industry: "数据中心", year: "2026", language: "English", initiator: "孙八", createdAt: "2026-06-03 10:10", updatedAt: "2026-06-09 17:31", updatedBy: "张三", status: "final", templateId: "dc-risk" },
  { id: "R2026053006", name: "光伏产业链风险研究报告", industry: "新能源", year: "2025", language: "中文", initiator: "钱七", createdAt: "2026-05-30 13:25", updatedAt: "2026-06-06 12:12", updatedBy: "钱七", status: "exported", templateId: "new-energy-risk" },
  { id: "R2026052607", name: "半导体行业周期跟踪报告", industry: "半导体", year: "2025", language: "双语", initiator: "王五", createdAt: "2026-05-26 09:52", updatedAt: "2026-06-03 15:37", updatedBy: "王五", status: "draft", templateId: "semi-risk" },
  { id: "R2026052108", name: "AI 算力基础设施项目筛选报告", industry: "数据中心", year: "2025", language: "中文", initiator: "张三", createdAt: "2026-05-21 18:05", updatedAt: "2026-05-30 11:20", updatedBy: "孙八", status: "final", templateId: "dc-financing" },
  { id: "R2026051809", name: "储能项目收益敏感性分析报告", industry: "新能源", year: "2025", language: "中文", initiator: "李四", createdAt: "2026-05-18 14:46", updatedAt: "2026-05-24 16:28", updatedBy: "赵六", status: "draft", templateId: "new-energy-project" },
  { id: "R2026051210", name: "国产替代半导体公司池报告", industry: "半导体", year: "2025", language: "中文", initiator: "钱七", createdAt: "2026-05-12 10:35", updatedAt: "2026-05-20 09:55", updatedBy: "王五", status: "exported", templateId: "semi-company" },
];

const approvalApplications = [
  {
    id: "A2026061101",
    templateName: "AI 算力基础设施投后跟踪模板",
    industry: "数据中心",
    summary: "由已定稿报告沉淀的投后跟踪模板，强调指标监控、资本开支变化和风险更新。",
    sourceReportName: "AI 算力基础设施项目筛选报告",
    applicant: "李四",
    submittedAt: "2026-06-11 09:40",
    chapters: [
      { id: "app-dc-1", title: "一、项目概览", level: 1, description: "说明项目范围、资产类型、区域和核心投资假设。", prompt: "请概述项目基本情况、投资边界、核心假设和待复核事项。" },
      { id: "app-dc-2", title: "二、运营指标跟踪", level: 1, description: "跟踪上架率、客户结构、电力成本和现金流表现。", prompt: "请基于投后资料跟踪运营指标变化，并识别偏离初始假设的事项。" },
      { id: "app-dc-3", title: "三、风险更新", level: 1, description: "更新政策、能源、客户集中度和融资风险。", prompt: "请以审慎语气列示新增风险、已缓释风险和下一步核查重点。" },
    ],
    status: "pending",
    reviewer: "",
    reviewedAt: "",
    rejectReason: "",
  },
  {
    id: "A2026061002",
    templateName: "储能项目收益复盘模板",
    industry: "新能源",
    summary: "用于将储能项目复盘报告沉淀为后续可复用模板。",
    sourceReportName: "储能项目收益敏感性分析报告",
    applicant: "王五",
    submittedAt: "2026-06-10 16:22",
    chapters: [
      { id: "app-ne-1", title: "一、项目摘要", level: 1, description: "概述项目类型、装机规模、商业模式和收益来源。", prompt: "请总结储能项目的基本情况、收益来源、核心假设和资料限制。" },
      { id: "app-ne-2", title: "二、收益敏感性", level: 1, description: "分析电价、利用小时、容量电费等关键变量变化。", prompt: "请围绕关键变量进行收益敏感性分析，并标注需要人工复核的数据口径。" },
    ],
    status: "pending",
    reviewer: "",
    reviewedAt: "",
    rejectReason: "",
  },
  {
    id: "A2026060803",
    templateName: "半导体客户认证分析模板",
    industry: "半导体",
    summary: "聚焦客户认证周期、订单转化和技术壁垒。",
    sourceReportName: "半导体设备企业研究报告",
    applicant: "赵六",
    submittedAt: "2026-06-08 11:35",
    chapters: [
      { id: "app-semi-1", title: "一、产品与客户概览", level: 1, description: "梳理产品线、目标客户和认证阶段。", prompt: "请梳理公司产品线、客户认证阶段、订单转化风险和待验证事项。" },
      { id: "app-semi-2", title: "二、认证进度与风险", level: 1, description: "识别认证周期、替代供应商和量产爬坡风险。", prompt: "请分析认证进度、客户集中度、量产爬坡和技术替代风险。" },
    ],
    status: "approved",
    reviewer: "张三",
    reviewedAt: "2026-06-09 10:20",
    rejectReason: "",
  },
];

const citationPlan = {
  intro: ["S1", "S2", "S4"],
  "dc-category": ["S1", "S3", "S2"],
  chain: ["S3", "S1", "S4"],
  model: ["S3", "S4", "S1"],
  market: ["S1", "S4", "S3"],
  "global-market": ["S1", "S4", "S3"],
  "china-market": ["S2", "S4", "S3"],
  "hk-market": ["S3", "S1", "S2"],
  "sea-market": ["S3", "S1", "S4"],
  risk: ["S2", "S4", "S1"],
  strategy: ["S3", "S2", "S4"],
  appendix: ["S1", "S2", "S3"],
};

const aiScenarios = [
  { title: "参考资料解析与摘要", input: "PDF、表格、政策文件", output: "章节可引用素材包", difficulty: "中", bottleneck: "资料口径不一致，需要人工确认关键数据。" },
  { title: "章节默认 prompt 起草", input: "报告模板、行业、语言", output: "每章可编辑 prompt", difficulty: "低", bottleneck: "默认 prompt 容易过泛，需要沉淀团队写作范式。" },
  { title: "单章节正文生成", input: "当前章节 prompt、资料摘要、报告信息", output: "章节正文版本", difficulty: "中高", bottleneck: "引用准确性、投研语气、段落结构稳定性。" },
  { title: "章节重生成", input: "同一章节上下文与修改后的 prompt", output: "新版本", difficulty: "中", bottleneck: "多版本差异难以快速判断，需要版本摘要。" },
  { title: "投研语气润色", input: "章节正文", output: "更审慎的内部研究表达", difficulty: "中", bottleneck: "避免过度确定性和营销化措辞。" },
  { title: "风险要点抽取", input: "资料包、章节草稿", output: "政策/市场/财务等风险列表", difficulty: "高", bottleneck: "需要区分事实风险、推断风险和待验证风险。" },
  { title: "区域市场对比", input: "全球、中国、香港、东南亚资料", output: "区域差异分析", difficulty: "高", bottleneck: "不同地区数据年份和统计口径不同。" },
  { title: "导出前完整性检查", input: "所有章节当前版本", output: "缺失、引用不足、未确认版本提醒", difficulty: "中", bottleneck: "检查规则需要和团队交付标准绑定。" },
];

const sampleParagraphs = {
  intro: [
    "数据中心行业是承载云计算、AI训练与推理、金融交易和企业数字化系统的核心基础设施。对投行业务而言，本行业兼具重资产、长周期、政策约束强和客户集中度高等特征。",
    "本报告以数据中心运营商、算力基础设施投资主体及潜在融资标的为主要研究对象，重点关注供需周期、能源约束、区域监管和资本开支变化对项目风险收益的影响。",
  ],
  "dc-category": [
    "数据中心可按服务对象、等级标准、部署形态与算力用途进行分类。传统托管型数据中心强调机柜、电力和网络服务，AI算力型数据中心则更依赖高密度供电、液冷能力和GPU集群运维。",
    "从商业含义看，批发型项目更依赖大客户长期合约，零售型项目客户分散但销售周期更长。金融与跨境业务客户通常对合规、网络稳定性和灾备能力有更高要求。",
  ],
  chain: [
    "产业链上游包括土地、电力、网络、服务器、制冷、UPS及工程建设服务。中游为数据中心开发、建设、运营与资产管理，下游包括云厂商、互联网平台、金融机构、企业客户及AI应用公司。",
    "行业价值分配的关键在于电力获取能力、核心城市资源、客户合约质量和运维效率。具备低成本电力与合规资源的运营商在新一轮AI算力需求中更具议价能力。",
  ],
  model: [
    "数据中心运营模式主要包括自建自用、批发型托管、零售型托管、云厂商定制和资产证券化/REITs模式。不同模式对应不同现金流稳定性、资本开支强度和客户集中风险。",
    "批发型托管通常通过长期租约锁定现金流，但对单一大客户依赖较高。零售型模式毛利弹性较好，但销售与运维复杂度更高。定制化项目则需要在建设前充分验证客户信用和需求持续性。",
  ],
  market: [
    "全球数据中心市场受到AI算力需求、云迁移、金融系统韧性建设和企业数字化投入共同推动。与此同时，电力接入、土地审批、碳排约束和资本成本上升正在改变区域供给格局。",
    "区域市场分化明显：成熟市场关注存量资产改造和能源效率，新兴市场关注新增供给、外资进入和政策确定性。投行业务需要同时评估增长弹性和退出路径。",
  ],
  "global-market": [
    "全球数据中心需求继续向AI训练、推理和高性能计算场景集中，北美仍是规模最大市场，欧洲受能源和监管约束影响较强，亚太市场则呈现更高增速和更明显的区域分化。",
    "头部云厂商资本开支仍是短期需求的重要指标，但供给端约束正在从土地稀缺转向电力容量、并网周期和绿色能源采购能力。该变化提升了存量优质资产的稀缺性。",
  ],
  "china-market": [
    "中国市场在东数西算、算力网络和地方产业政策推动下持续扩容，但一线城市能耗指标约束和部分区域供需错配使项目回报差异扩大。",
    "云厂商和AI企业需求仍具备增长潜力，但价格竞争、机柜上架率波动和融资成本变化会影响运营商现金流稳定性。项目筛选应重点关注客户合约、能耗指标和电力成本。",
  ],
  "hk-market": [
    "香港市场具备跨境连接、金融客户集中和法治合规优势，适合承载金融、跨境数据和灾备相关需求。但土地、电力和建设周期限制使新增供给弹性相对有限。",
    "与新加坡相比，香港在大湾区连接和金融客户方面具备差异化优势，但需要持续关注跨境数据合规、能源成本和区域竞争带来的客户迁移风险。",
  ],
  "sea-market": [
    "东南亚市场受云服务下沉、数字经济增长和新加坡外溢需求推动，马来西亚、印尼、泰国等地吸引较多新增投资。不同市场在电力成本、审批效率和外资政策方面差异较大。",
    "该区域机会主要来自新增供给和跨国客户布局，但项目风险集中在电力可靠性、政策连续性、汇率、土地权属和本地合作伙伴执行能力。",
  ],
  risk: [
    "行业主要风险包括政策与能耗监管、供需周期错配、客户集中度、融资成本上升、技术路线变化和地缘政治影响。其中能源与碳排约束正在成为项目可行性的前置条件。",
    "对投行业务而言，风险评估不应仅关注市场规模增长，还需要验证客户合约可执行性、上架率爬坡节奏、资本开支超支可能性和潜在退出渠道。",
  ],
  strategy: [
    "业务拓展可优先关注具备核心区域资源、低成本电力、金融或云厂商客户基础的运营商，以及拥有明确扩建计划或资产证券化诉求的项目主体。",
    "建议建立项目筛选清单：区域政策确定性、电力容量、客户合约质量、建设进度、融资结构、ESG约束和退出路径。对东南亚与香港项目，应增加跨境合规和外汇风险尽调。",
  ],
  appendix: [
    "附件建议包括：参考资料清单、市场规模口径说明、样本公司列表、区域政策摘要、主要风险评级表和关键假设说明。",
    "所有市场数据应标注来源、年份、币种和统计口径。对预测类数据，应区分第三方机构预测、公司指引和内部测算。",
  ],
};

const state = {
  screen: "home",
  mode: "editor",
  selectedId: "intro",
  toast: "",
  exportLog: [],
  promptModalOpen: false,
  templatePromptModalOpen: false,
  transferModal: {
    open: false,
    reportId: "",
    selectedUser: "",
  },
  managementTab: "templates",
  templateFilters: {
    query: "",
    industry: "全部",
    lock: "全部",
  },
  templateEditor: {
    mode: "create",
    templateId: "",
    selectedChapterId: "",
    draft: null,
    newIndustryName: "",
    draggedChapterId: "",
  },
  approvalDetail: {
    open: false,
    applicationId: "",
    rejectReason: "",
  },
  promptDraft: {
    objective: "",
    audience: "投行内部行业研究团队",
    coreQuestions: "",
    analysisDimensions: "",
    sourceRequirements: "",
    outputFormat: "",
  },
  templatePromptDraft: {
    objective: "",
    audience: "投行内部行业研究团队",
    coreQuestions: "",
    analysisDimensions: "",
    sourceRequirements: "",
    outputFormat: "",
  },
  project: {
    name: "数据中心行业风险研究报告",
    industry: "数据中心",
    year: "2026",
    language: "中文",
  },
  createDraft: {
    name: "",
    industry: "数据中心",
    year: "2026",
    language: "中文",
    templateId: "dc-risk",
    uploadedDocIds: [],
  },
  sections: {},
};

function initSections(template = activeTemplate(), selectedDocIds = []) {
  const chapters = template?.chapters || reportTemplate;
  const sourcePool = selectedDocIds.length ? selectedDocIds : sourceDocs.slice(0, 3).map((doc) => doc.id);
  reportTemplate = chapters.map((item) => ({ ...item, level: 1 }));
  state.sections = {};
  state.selectedId = reportTemplate[0]?.id || "";

  reportTemplate.forEach((item, index) => {
    const defaultSourceIds = index > 8 && sourceDocs.length > 3
      ? sourcePool.concat(sourceDocs[3]?.id).filter(Boolean)
      : sourcePool;
    const prompt = defaultPromptFor(item);
    const seedVersion = {
      id: `${item.id}-v1`,
      label: "V1",
      time: `2026-06-10 ${String(9 + Math.floor(index / 3)).padStart(2, "0")}:${String((index * 7) % 60).padStart(2, "0")}`,
      author: index > Math.max(3, reportTemplate.length - 3) ? "待生成" : "AI 初稿",
      summary: index > Math.max(3, reportTemplate.length - 3) ? "该章节尚未生成正式内容。" : "基于参考资料生成的投研口径初稿。",
      sources: index > Math.max(3, reportTemplate.length - 3) ? ["待补充资料"] : selectedSourceNames(defaultSourceIds),
      status: index > Math.max(3, reportTemplate.length - 3) ? "draft" : "confirmed",
      content: index > Math.max(3, reportTemplate.length - 3) ? "" : buildContent(item.id, item.title, 1),
      prompt,
    };

    state.sections[item.id] = {
      ...item,
      prompt,
      outputOptions: createDefaultOutputOptions(),
      currentVersionId: seedVersion.id,
      selectedSourceIds: defaultSourceIds,
      versions: [seedVersion],
      isGenerating: false,
      dirty: false,
    };
  });
}

function createDefaultOutputOptions() {
  return {
    tablesEnabled: false,
    chartsEnabled: false,
    tables: [],
    charts: [],
  };
}

function createBlankOutputTable() {
  return {
    title: "章节关键数据表",
    fields: [
      { name: "指标名称", description: "说明该字段对应的指标口径或业务含义。", primary: true },
      { name: "指标值", description: "填写指标对应的数据、金额、比例或判断结果。", primary: false },
    ],
  };
}

function createBlankOutputChart(section = currentSection()) {
  return {
    sourceDocId: section?.selectedSourceIds?.[0] || "",
    description: "建议明确图表的章节位置及名称，例如：参考《行业白皮书》第三章图 3-2“全球数据中心容量预测”。",
  };
}

function ensureSectionOutputOptions(section = currentSection()) {
  if (!section.outputOptions) section.outputOptions = createDefaultOutputOptions();
  if (!Array.isArray(section.outputOptions.tables)) section.outputOptions.tables = [];
  if (!Array.isArray(section.outputOptions.charts)) section.outputOptions.charts = [];
  section.outputOptions.tables.forEach((table) => {
    if (!Array.isArray(table.fields)) table.fields = [];
    if (!table.fields.some((field) => field.primary) && table.fields[0]) {
      table.fields[0].primary = true;
    }
  });
  normalizeOutputReferences(section);
  return section.outputOptions;
}

function normalizeOutputReferences(section = currentSection()) {
  if (!section?.outputOptions) return;
  section.outputOptions.charts.forEach((chart) => {
    if (!section.selectedSourceIds.includes(chart.sourceDocId)) {
      chart.sourceDocId = section.selectedSourceIds[0] || "";
    }
  });
}

function industries() {
  return [...new Set(templateCatalog.map((template) => template.industry))];
}

function templatesForIndustry(industry = state.createDraft.industry) {
  return templateCatalog.filter((template) => template.industry === industry).map(ensureTemplateMeta);
}

function activeTemplate() {
  return ensureTemplateMeta(templateCatalog.find((template) => template.id === state.createDraft.templateId)
    || templatesForIndustry()[0]
    || templateCatalog[0]);
}

function defaultPromptFor(item) {
  if (defaultPrompts[item.id]) return defaultPrompts[item.id];
  return [
    `请以投行内部行业研究报告的语气，撰写“${item.title}”章节。`,
    `报告基础信息：行业=${state.project.industry || state.createDraft.industry}；年份=${state.project.year || state.createDraft.year}；语言=${state.project.language || state.createDraft.language}。`,
    "要求先给结论，再展开论据；区分事实、推断和待验证事项；避免营销化表达；涉及数据、预测和政策判断时说明资料口径限制。",
  ].join("\n");
}

function buildContent(id, title, versionNumber, section = null) {
  const paragraphs = sampleParagraphs[id] || ["该章节内容将根据参考资料和章节 prompt 生成。"];
  const sourceLine = versionNumber > 1
    ? "本版本在上一版基础上进一步收紧投研表达，并补充对资料口径的审慎说明。"
    : "以下内容为基于当前资料包生成的章节初稿，仍需研究员复核关键数据与判断。";

  return `
    <h2>${title}</h2>
    ${paragraphs.map((paragraph, index) => `<p>${paragraph} ${citation(id, index)}</p>`).join("")}
    <ul>
      <li>关键判断：行业增长机会与能源、监管、客户集中度风险需要同步评估。 ${citation(id, 2)}</li>
      <li>待复核事项：市场规模预测、区域政策有效期、客户合约期限与价格条款。 ${citation(id, 1)}</li>
      <li>资料来源：行业白皮书、政策汇编、运营商样本池与资本开支跟踪表。 ${citation(id, 0)}</li>
    </ul>
    <p>${sourceLine} ${citation(id, 2)}</p>
    ${section ? buildSectionOutputContent(section) : ""}
  `;
}

function buildSectionOutputContent(section) {
  const outputOptions = ensureSectionOutputOptions(section);
  const tableHtml = outputOptions.tablesEnabled
    ? outputOptions.tables
      .filter((table) => table.fields.some((field) => field.name.trim()))
      .map((table, index) => renderGeneratedTable(table, index))
      .join("")
    : "";
  const chartHtml = outputOptions.chartsEnabled
    ? outputOptions.charts
      .filter((chart) => chart.sourceDocId || chart.description.trim())
      .map((chart, index) => renderGeneratedChartReference(chart, index))
      .join("")
    : "";

  if (!tableHtml && !chartHtml) return "";

  return `
    <section class="generated-output-block">
      ${tableHtml ? `<h3>建议表格</h3>${tableHtml}` : ""}
      ${chartHtml ? `<h3>引用图表</h3>${chartHtml}` : ""}
    </section>
  `;
}

function renderGeneratedTable(table, index) {
  const fields = table.fields.filter((field) => field.name.trim());
  const primaryField = fields.find((field) => field.primary)?.name || "未指定";
  return `
    <figure class="generated-table-wrap">
      <figcaption>表 ${index + 1}：${escapeHtml(table.title || "未命名表格")}（主键：${escapeHtml(primaryField)}）</figcaption>
      <table>
        <thead>
          <tr>${fields.map((field) => `<th>${escapeHtml(field.name)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          <tr>
            ${fields.map((field) => `
              <td>
                ${escapeHtml(field.description || "请补充字段口径说明")}
                ${field.primary ? `<strong>主键</strong>` : ""}
              </td>
            `).join("")}
          </tr>
        </tbody>
      </table>
    </figure>
  `;
}

function renderGeneratedChartReference(chart, index) {
  const source = sourceDocs.find((doc) => doc.id === chart.sourceDocId);
  return `
    <figure class="generated-chart-reference">
      <figcaption>图 ${index + 1}：引用自 ${escapeHtml(source?.name || "待选择参考文档")}</figcaption>
      <p>${escapeHtml(chart.description || "建议明确图表的章节位置及名称。")}</p>
    </figure>
  `;
}

function citation(sectionId, index) {
  const sourceIds = citationPlan[sectionId] || ["S1", "S2", "S3"];
  const sourceId = sourceIds[index % sourceIds.length];
  const source = sourceDocs.find((doc) => doc.id === sourceId) || sourceDocs[0];
  const preview = `${source.name}｜${source.type}｜${source.excerpt}`;
  return `<span class="citation" contenteditable="false" tabindex="0" data-preview="${escapeAttr(preview)}">[${source.id.slice(1)}]</span>`;
}

function selectedSourceNames(sourceIds = currentSection().selectedSourceIds) {
  return sourceIds
    .map((id) => sourceDocs.find((doc) => doc.id === id)?.name)
    .filter(Boolean);
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function currentSection() {
  return state.sections[state.selectedId];
}

function currentVersion(section = currentSection()) {
  return section.versions.find((version) => version.id === section.currentVersionId) || section.versions[0];
}

function showToast(message) {
  state.toast = message;
  render();
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2600);
}

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
}

function render() {
  const app = document.querySelector("#app");
  const isCreateScreen = state.screen === "create";
  const isWorkspaceScreen = state.screen === "workspace";
  const isPortalScreen = state.screen === "home"
    || state.screen === "report-center"
    || state.screen === "management"
    || state.screen === "template-editor";
  const mainContent = isPortalScreen
    ? `<main class="portal-pane">${renderPortalScreen()}</main>`
    : `
      <main class="workspace">
        ${isCreateScreen ? renderCreateLeftRail() : renderLeftRail()}
        <section class="center-pane">
          ${isCreateScreen ? renderCreateCenter() : ""}
          ${isWorkspaceScreen && state.mode === "editor" ? renderEditor() : ""}
          ${isWorkspaceScreen && state.mode === "preview" ? renderPreview() : ""}
          ${isWorkspaceScreen && state.mode === "map" ? renderAiMap() : ""}
        </section>
        ${isCreateScreen ? renderCreateRightRail() : renderRightRail()}
      </main>
    `;

  app.innerHTML = `
    <div class="app-shell">
      ${renderTopbar()}
      ${mainContent}
      <div class="toast ${state.toast ? "show" : ""}">${state.toast}</div>
      <div id="citation-tooltip" class="citation-tooltip" role="tooltip"></div>
      ${state.promptModalOpen ? renderPromptModal() : ""}
      ${state.templatePromptModalOpen ? renderTemplatePromptModal() : ""}
      ${state.transferModal.open ? renderTransferModal() : ""}
      ${state.approvalDetail.open ? renderApprovalDetailModal() : ""}
    </div>
  `;
  bindEvents();
}

function renderPortalScreen() {
  if (state.screen === "home") return renderHome();
  if (state.screen === "report-center") return renderReportCenter();
  if (state.screen === "management") return renderManagement();
  if (state.screen === "template-editor") return renderTemplateEditor();
  return renderHome();
}

function renderTopbar() {
  if (state.screen === "home"
    || state.screen === "report-center"
    || state.screen === "create"
    || state.screen === "management"
    || state.screen === "template-editor") {
    return `
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">R</div>
          <div class="brand-title">
            <strong>AI 报告生成助手</strong>
            <span>投行内部行业风险研究 Demo</span>
          </div>
        </div>
        <nav class="mode-tabs">
          <button data-screen="home" class="${state.screen === "home" ? "active" : ""}">首页</button>
          <button data-screen="create" class="${state.screen === "create" ? "active" : ""}">创建报告</button>
          <button data-screen="report-center" class="${state.screen === "report-center" ? "active" : ""}">报告中心</button>
          <button data-screen="management" class="${state.screen === "management" || state.screen === "template-editor" ? "active" : ""}">管理中心</button>
        </nav>
        <div class="top-actions">
          ${state.screen === "create" ? `<button class="ghost-btn" data-action="fill-sample-create">填入示例</button>` : ""}
          ${state.screen === "template-editor" ? `<button class="ghost-btn" data-screen="management">返回管理中心</button>` : ""}
        </div>
      </header>
    `;
  }

  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">R</div>
        <div class="brand-title">
          <strong>AI 报告生成助手</strong>
          <span>投行内部行业风险研究 Demo</span>
        </div>
      </div>
      <nav class="mode-tabs">
        <button data-mode="editor" class="${state.mode === "editor" ? "active" : ""}">章节编辑</button>
        <button data-mode="preview" class="${state.mode === "preview" ? "active" : ""}">整份预览</button>
        <button data-mode="map" class="${state.mode === "map" ? "active" : ""}">AI 调用地图</button>
      </nav>
      <div class="top-actions">
        <button class="ghost-btn" data-screen="home">首页</button>
        <button class="ghost-btn" data-action="check">导出前检查</button>
        <button class="primary-btn" data-mode="preview">预览并导出</button>
      </div>
    </header>
  `;
}

function renderHome() {
  const recent = recentReports(10);
  return `
    <section class="portal-page">
      <header class="portal-head">
        <div>
          <div class="crumb">首页 / AI 报告生成助手</div>
          <h1>报告工作台</h1>
        </div>
      </header>

      <div class="entry-grid">
        ${renderEntryCard("创建报告", "填写基础信息、选择行业模板，并进入章节编辑流程。", "create", "primary")}
        ${renderEntryCard("报告中心", "查看全部报告、编辑报告、移交发起人或删除记录。", "report-center", "")}
        ${renderEntryCard("管理中心", "模板、用户、权限和系统配置页面。", "management", "muted")}
      </div>

      <section class="portal-section">
        <div class="portal-section-head">
          <div>
            <h2>最近 10 份报告</h2>
            <p>按最近更新时间排序，快速回到正在处理的报告。</p>
          </div>
          <button class="quiet-btn" data-screen="report-center">查看全部</button>
        </div>
        ${renderReportTable(recent, { showUpdatedBy: false, showActions: false })}
      </section>
    </section>
  `;
}

function renderReportCenter() {
  return `
    <section class="portal-page report-center-page">
      <header class="portal-head">
        <div>
          <div class="crumb">报告中心 / 全部报告</div>
          <h1>报告列表</h1>
        </div>
        <button class="primary-btn" data-screen="create">创建报告</button>
      </header>

      <section class="portal-section">
        <div class="portal-section-head">
          <div>
            <h2>全部报告</h2>
            <p>展示报告流转信息，并提供编辑、删除、移交发起人操作。</p>
          </div>
          <span class="small-note">${reports.length} 条记录</span>
        </div>
        ${renderReportTable(reports, { showUpdatedBy: true, showActions: true })}
      </section>
    </section>
  `;
}

function renderManagement() {
  const pendingCount = pendingApprovalCount();
  return `
    <section class="portal-page management-page">
      <header class="portal-head">
        <div>
          <div class="crumb">管理中心 / ${state.managementTab === "templates" ? "模板配置" : "审批中心"}</div>
          <h1>管理中心</h1>
        </div>
        <button class="primary-btn" data-action="new-template">新建模板</button>
      </header>

      <div class="management-tabs">
        <button class="${state.managementTab === "templates" ? "active" : ""}" data-management-tab="templates">模板配置</button>
        <button class="${state.managementTab === "approvals" ? "active" : ""}" data-management-tab="approvals">审批中心 ${pendingCount}</button>
      </div>

      ${state.managementTab === "templates" ? renderTemplateManagement() : renderApprovalCenter()}
    </section>
  `;
}

function renderTemplateManagement() {
  const templates = filteredTemplates();
  return `
    <section class="portal-section">
      <div class="portal-section-head management-filter-head">
        <div>
          <h2>模板配置</h2>
          <p>管理行业模板、章节结构和章节 Prompt。当前用户：${currentUser.name}，管理员。</p>
        </div>
        <div class="management-filters">
          <input data-template-filter="query" value="${escapeAttr(state.templateFilters.query)}" placeholder="搜索模板名称或简介" />
          <select data-template-filter="industry">
            ${["全部"].concat(managementIndustries()).map((industry) => `<option ${state.templateFilters.industry === industry ? "selected" : ""}>${industry}</option>`).join("")}
          </select>
          <select data-template-filter="lock">
            ${["全部", "已锁定", "未锁定"].map((status) => `<option ${state.templateFilters.lock === status ? "selected" : ""}>${status}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="managed-template-list">
        ${templates.length ? templates.map(renderManagedTemplateCard).join("") : `<div class="empty-note">暂无符合条件的模板。</div>`}
      </div>
    </section>
  `;
}

function renderManagedTemplateCard(template) {
  const usage = templateUsageCount(template.id);
  const editable = canEditTemplate(template);
  const lockedByOther = template.lockedBy && template.lockedBy !== currentUser.name;
  return `
    <article class="managed-template-card ${template.lockedBy ? "locked" : ""}">
      <div class="managed-template-main">
        <div>
          <div class="template-title-row">
            <h2>${template.name}</h2>
            <span class="status-pill">${template.industry}</span>
            <span class="status-pill ${template.lockedBy ? "warn" : "done"}">${template.lockedBy ? `已锁定：${template.lockedBy}` : "未锁定"}</span>
            ${lockedByOther ? `<span class="status-pill danger">只可复制</span>` : ""}
          </div>
          <p>${template.summary}</p>
          <div class="meta-row">
            <span class="meta-chip">${template.chapters.length} 个章节</span>
            <span class="meta-chip">${usage} 份报告使用</span>
            <span class="meta-chip">更新：${template.updatedBy} / ${template.updatedAt}</span>
          </div>
        </div>
        <div class="managed-actions">
          <button class="quiet-btn" data-template-action="edit" data-template-id="${template.id}" ${editable ? "" : "disabled"}>编辑</button>
          <button class="quiet-btn" data-template-action="copy" data-template-id="${template.id}">复制</button>
          <button class="quiet-btn" data-template-action="${template.lockedBy ? "unlock" : "lock"}" data-template-id="${template.id}" ${template.lockedBy && !canUnlockTemplate(template) ? "disabled" : ""}>${template.lockedBy ? "解锁" : "锁定"}</button>
          <button class="quiet-btn danger-btn" data-template-action="delete" data-template-id="${template.id}" ${canDeleteTemplate(template) ? "" : "disabled"}>删除</button>
        </div>
      </div>
      <div class="managed-chapter-preview">
        ${template.chapters.map((chapter) => `<span>${chapter.title}</span>`).join("")}
      </div>
    </article>
  `;
}

function renderApprovalCenter() {
  return `
    <section class="portal-section">
      <div class="portal-section-head">
        <div>
          <h2>模板审批</h2>
          <p>审批由报告结构沉淀而来的模板申请。同意后会创建为正式模板。</p>
        </div>
        <span class="small-note">${pendingApprovalCount()} 条待审批</span>
      </div>
      <div class="report-table-wrap">
        <table class="report-table approval-table">
          <thead>
            <tr>
              <th>申请模板</th>
              <th>行业</th>
              <th>来源报告</th>
              <th>申请人</th>
              <th>申请时间</th>
              <th>章节</th>
              <th>状态</th>
              <th>审批人</th>
              <th>审批时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${approvalApplications.map((application) => `
              <tr>
                <td><strong>${application.templateName}</strong></td>
                <td>${application.industry}</td>
                <td><button class="report-name-link" data-source-report="${escapeAttr(application.sourceReportName)}">${application.sourceReportName}</button></td>
                <td>${application.applicant}</td>
                <td>${application.submittedAt}</td>
                <td>${application.chapters.length}</td>
                <td><span class="status-pill ${approvalStatusClass(application.status)}">${approvalStatusLabel(application.status)}</span></td>
                <td>${application.reviewer || "-"}</td>
                <td>${application.reviewedAt || "-"}</td>
                <td>
                  <div class="table-actions">
                    <button class="quiet-btn" data-approval-action="view" data-application-id="${application.id}">查看</button>
                    <button class="quiet-btn" data-approval-action="approve" data-application-id="${application.id}" ${application.status === "pending" ? "" : "disabled"}>同意</button>
                    <button class="quiet-btn danger-btn" data-approval-action="reject" data-application-id="${application.id}" ${application.status === "pending" ? "" : "disabled"}>拒绝</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderTemplateEditor() {
  const editor = state.templateEditor;
  const draft = editor.draft || createBlankTemplateDraft();
  const selectedChapter = selectedTemplateChapter() || draft.chapters[0];
  const usage = editor.mode === "edit" ? templateUsageCount(draft.id) : 0;
  return `
    <section class="portal-page template-editor-page">
      <header class="portal-head">
        <div>
          <div class="crumb">管理中心 / 模板编辑</div>
          <h1>${editor.mode === "edit" ? "编辑模板" : "新建模板"}</h1>
        </div>
        <div class="top-actions">
          <button class="ghost-btn" data-screen="management">取消</button>
          <button class="primary-btn" data-action="save-template">保存模板</button>
        </div>
      </header>

      <div class="template-editor-layout">
        <aside class="template-editor-side">
          <section class="panel-card">
            <header>
              <h3>基础信息</h3>
              <span class="status-pill">${usage} 份报告使用</span>
            </header>
            <div class="panel-body project-grid">
              <label class="field">
                <span>模板名称</span>
                <input data-template-draft-field="name" value="${escapeAttr(draft.name)}" placeholder="模板名称不可重复" />
              </label>
              <label class="field">
                <span>行业</span>
                <select data-template-draft-field="industry">
                  ${managementIndustries().map((industry) => `<option ${draft.industry === industry ? "selected" : ""}>${industry}</option>`).join("")}
                </select>
              </label>
              <div class="add-industry-row">
                <input data-new-industry value="${escapeAttr(editor.newIndustryName)}" placeholder="新增行业名称" />
                <button class="quiet-btn" data-action="add-industry">新增</button>
              </div>
              <label class="field">
                <span>模板简介</span>
                <textarea class="summary-textarea" data-template-draft-field="summary">${draft.summary}</textarea>
              </label>
            </div>
          </section>
        </aside>

        <section class="template-structure-main">
          <section class="panel-card structure-card">
            <header>
              <h3>章节结构</h3>
              <button class="quiet-btn" data-action="add-template-chapter">新增章节</button>
            </header>
            <div class="template-chapter-outline">
              ${draft.chapters.map((chapter, index) => `
                <button class="outline-chapter ${chapter.id === selectedChapter.id ? "active" : ""}" draggable="true" data-editor-chapter="${chapter.id}">
                  <span>${chapter.title || "未命名章节"}</span>
                  <em>${chapter.description || "暂无内容描述"}</em>
                  <small>${index + 1}</small>
                </button>
              `).join("")}
            </div>
          </section>
        </section>

        <aside class="template-editor-detail">
          <section class="panel-card template-section-paper">
            <header>
              <h1>${selectedChapter.title || "未命名章节"}</h1>
              <span class="status-pill">当前章节</span>
            </header>
            <div class="template-section-editor">
              <label class="field">
                <span>章节标题</span>
                <input data-template-chapter-field="title" value="${escapeAttr(selectedChapter.title)}" />
              </label>
              <label class="field">
                <span>内容描述</span>
                <textarea data-template-chapter-field="description">${selectedChapter.description || ""}</textarea>
              </label>
              <div class="prompt-helper-bar">
                <span>基于模板信息和章节描述生成章节 Prompt</span>
                <button class="quiet-btn" data-action="generate-template-prompt">AI 辅助生成</button>
              </div>
              <label class="field">
                <span>章节 Prompt</span>
                <textarea data-template-chapter-field="prompt">${selectedChapter.prompt || ""}</textarea>
              </label>
              <div class="template-section-actions">
                <button class="quiet-btn" data-action="move-template-chapter-up">上移</button>
                <button class="quiet-btn" data-action="move-template-chapter-down">下移</button>
                <button class="quiet-btn" data-action="copy-template-chapter">复制章节</button>
                <button class="quiet-btn danger-btn" data-action="delete-template-chapter">删除章节</button>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </section>
  `;
}

function renderApprovalDetailModal() {
  const application = approvalApplications.find((item) => item.id === state.approvalDetail.applicationId);
  if (!application) return "";
  return `
    <div class="modal-backdrop" data-action="close-approval-detail">
      <section class="prompt-modal approval-detail-modal" role="dialog" aria-modal="true" aria-label="审批详情" data-modal-panel>
        <header>
          <div>
            <span class="small-note">${approvalStatusLabel(application.status)}</span>
            <h2>${application.templateName}</h2>
          </div>
          <button class="quiet-btn" data-action="close-approval-detail">关闭</button>
        </header>
        <div class="approval-detail-body">
          <div class="transfer-report">
            <button class="report-name-link source-report-title" data-source-report="${escapeAttr(application.sourceReportName)}">${application.sourceReportName}</button>
            <span>行业：${application.industry}｜申请人：${application.applicant}｜申请时间：${application.submittedAt}</span>
            <span>${application.summary}</span>
          </div>
          <div class="approval-chapter-list">
            ${application.chapters.map((chapter) => `
              <article class="approval-chapter-card">
                <h3>${chapter.title}</h3>
                <div class="approval-field">
                  <span>内容描述</span>
                  <p>${chapter.description}</p>
                </div>
                <div class="approval-field">
                  <span>章节 Prompt</span>
                  <pre>${chapter.prompt}</pre>
                </div>
              </article>
            `).join("")}
          </div>
          ${application.status === "pending" ? `
            <label class="field">
              <span>拒绝原因</span>
              <textarea data-approval-reject-reason placeholder="拒绝时需填写原因">${state.approvalDetail.rejectReason}</textarea>
            </label>
          ` : application.rejectReason ? `<div class="empty-note">拒绝原因：${application.rejectReason}</div>` : ""}
        </div>
        <footer>
          <button class="ghost-btn" data-action="close-approval-detail">关闭</button>
          <button class="quiet-btn" data-action="approve-application" ${application.status === "pending" ? "" : "disabled"}>同意</button>
          <button class="primary-btn" data-action="reject-application" ${application.status === "pending" ? "" : "disabled"}>拒绝</button>
        </footer>
      </section>
    </div>
  `;
}

function renderEntryCard(title, description, target, tone) {
  const actionAttr = target === "management" ? `data-action="open-management"` : `data-screen="${target}"`;
  return `
    <button class="entry-card ${tone ? `entry-${tone}` : ""}" ${actionAttr}>
      <strong>${title}</strong>
      <span>${description}</span>
    </button>
  `;
}

function renderReportTable(rows, options = {}) {
  const { showUpdatedBy, showActions } = options;
  return `
    <div class="report-table-wrap">
      <table class="report-table">
        <thead>
          <tr>
            <th>报告名称</th>
            <th>行业</th>
            <th>年份</th>
            <th>语言</th>
            <th>发起人</th>
            <th>创建时间</th>
            <th>最近更新</th>
            ${showUpdatedBy ? "<th>更新人</th>" : ""}
            <th>状态</th>
            ${showActions ? "<th>操作</th>" : ""}
          </tr>
        </thead>
        <tbody>
          ${rows.map((report) => `
            <tr>
              <td><button class="report-name-link" data-report-action="edit" data-report-id="${report.id}">${report.name}</button></td>
              <td>${report.industry}</td>
              <td>${report.year}</td>
              <td>${report.language}</td>
              <td>${report.initiator}</td>
              <td>${report.createdAt}</td>
              <td>${report.updatedAt}</td>
              ${showUpdatedBy ? `<td>${report.updatedBy}</td>` : ""}
              <td><span class="status-pill ${reportStatusClass(report.status)}">${reportStatusLabel(report.status)}</span></td>
              ${showActions ? `
                <td>
                  <div class="table-actions">
                    <button class="quiet-btn" data-report-action="edit" data-report-id="${report.id}">编辑</button>
                    <button class="quiet-btn" data-report-action="transfer" data-report-id="${report.id}">移交发起人</button>
                    <button class="quiet-btn danger-btn" data-report-action="delete" data-report-id="${report.id}">删除</button>
                  </div>
                </td>
              ` : ""}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderTransferModal() {
  const report = reports.find((item) => item.id === state.transferModal.reportId);
  if (!report) return "";
  const candidates = reportUsers.filter((user) => user !== report.initiator);
  const selectedUser = state.transferModal.selectedUser || candidates[0] || "";
  return `
    <div class="modal-backdrop" data-action="close-transfer-modal">
      <section class="prompt-modal transfer-modal" role="dialog" aria-modal="true" aria-label="移交发起人" data-modal-panel>
        <header>
          <div>
            <span class="small-note">二次确认</span>
            <h2>移交发起人</h2>
          </div>
          <button class="quiet-btn" data-action="close-transfer-modal">关闭</button>
        </header>
        <div class="transfer-body">
          <div class="transfer-report">
            <strong>${report.name}</strong>
            <span>当前发起人：${report.initiator}</span>
          </div>
          <label class="field">
            <span>选择新的发起人</span>
            <select data-transfer-user>
              ${candidates.map((user) => `<option value="${user}" ${selectedUser === user ? "selected" : ""}>${user}</option>`).join("")}
            </select>
          </label>
          <p>确认后，该报告的发起人会变更为所选用户，并记录当前操作为最近更新。</p>
        </div>
        <footer>
          <button class="ghost-btn" data-action="close-transfer-modal">取消</button>
          <button class="primary-btn" data-action="confirm-transfer">确认移交</button>
        </footer>
      </section>
    </div>
  `;
}

function recentReports(limit) {
  return reports
    .slice()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

function reportStatusLabel(status) {
  const labels = {
    draft: "草稿",
    final: "已定稿",
    exported: "已导出",
  };
  return labels[status] || "草稿";
}

function reportStatusClass(status) {
  if (status === "draft") return "warn";
  if (status === "final") return "done";
  if (status === "exported") return "exported";
  return "";
}

function currentDateTime() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function ensureTemplateMeta(template) {
  if (!template.updatedBy) template.updatedBy = "张三";
  if (!template.updatedAt) template.updatedAt = "2026-06-10 09:00";
  if (template.lockedBy === undefined) template.lockedBy = "";
  template.chapters = template.chapters.map((chapter) => ({
    ...chapter,
    level: 1,
    description: chapter.description || `${chapter.title}章节用于沉淀该主题的研究边界、关键判断和待复核事项。`,
    prompt: chapter.prompt || defaultPromptFor(chapter),
  }));
  return template;
}

function managedTemplates() {
  return templateCatalog.map(ensureTemplateMeta);
}

function managementIndustries() {
  return [...new Set(managedTemplates().map((template) => template.industry))];
}

function templateUsageCount(templateId) {
  return reports.filter((report) => report.templateId === templateId).length;
}

function pendingApprovalCount() {
  return approvalApplications.filter((application) => application.status === "pending").length;
}

function filteredTemplates() {
  const filters = state.templateFilters;
  return managedTemplates().filter((template) => {
    const queryMatch = !filters.query.trim()
      || template.name.includes(filters.query.trim())
      || template.summary.includes(filters.query.trim());
    const industryMatch = filters.industry === "全部" || template.industry === filters.industry;
    const lockMatch = filters.lock === "全部"
      || (filters.lock === "已锁定" && template.lockedBy)
      || (filters.lock === "未锁定" && !template.lockedBy);
    return queryMatch && industryMatch && lockMatch;
  });
}

function canEditTemplate(template) {
  return !template.lockedBy || template.lockedBy === currentUser.name;
}

function canDeleteTemplate(template) {
  return canEditTemplate(template);
}

function canUnlockTemplate(template) {
  return template.lockedBy === currentUser.name;
}

function cloneTemplate(template) {
  return {
    ...ensureTemplateMeta(template),
    chapters: ensureTemplateMeta(template).chapters.map((chapter) => ({ ...chapter })),
  };
}

function createBlankTemplateDraft() {
  const chapterId = `chapter-${Date.now()}`;
  return {
    id: `template-${Date.now()}`,
    name: "",
    industry: "数据中心",
    summary: "",
    lockedBy: "",
    updatedBy: currentUser.name,
    updatedAt: currentDateTime(),
    chapters: [
      {
        id: chapterId,
        title: "一、新章节",
        level: 1,
        description: "说明本章节的分析目的、覆盖范围和需要复核的资料口径。",
        prompt: "请以投行内部行业研究报告的语气，撰写本章节内容，要求结构清晰、语气审慎，并标注待复核事项。",
      },
    ],
  };
}

function templateNameExists(name, ignoreId = "") {
  return managedTemplates().some((template) => template.name === name.trim() && template.id !== ignoreId);
}

function selectedTemplateChapter() {
  const draft = state.templateEditor.draft;
  return draft?.chapters.find((chapter) => chapter.id === state.templateEditor.selectedChapterId)
    || draft?.chapters[0];
}

function approvalStatusLabel(status) {
  const labels = {
    pending: "待审批",
    approved: "已同意",
    rejected: "已拒绝",
  };
  return labels[status] || "待审批";
}

function approvalStatusClass(status) {
  if (status === "pending") return "warn";
  if (status === "approved") return "done";
  if (status === "rejected") return "danger";
  return "";
}

function renderCreateLeftRail() {
  const draft = state.createDraft;
  const uploadedDocs = uploadedCreateDocs();
  return `
    <aside class="left-rail">
      <section class="rail-section">
        <div class="section-heading">
          <h2>基础信息</h2>
          <span class="small-note">创建前填写</span>
        </div>
        <div class="project-grid">
          <div class="field">
            <label>报告名称</label>
            <input data-create-field="name" value="${escapeAttr(draft.name)}" placeholder="例如：数据中心行业风险研究报告" />
          </div>
          <div class="field">
            <label>分析行业</label>
            <select data-create-field="industry">
              ${industries().map((industry) => `<option ${draft.industry === industry ? "selected" : ""}>${industry}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>年份</label>
            <select data-create-field="year">
              ${["2026", "2025", "2024", "2023"].map((year) => `<option ${draft.year === year ? "selected" : ""}>${year}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>语言</label>
            <select data-create-field="language">
              ${["中文", "English", "双语"].map((lang) => `<option ${draft.language === lang ? "selected" : ""}>${lang}</option>`).join("")}
            </select>
          </div>
        </div>
      </section>
      <section class="rail-section">
        <div class="section-heading">
          <h2>参考文档</h2>
          <span class="small-note">可选</span>
        </div>
        <div class="upload-row">
          <button class="quiet-btn" data-action="upload-doc">上传文档</button>
          <input class="file-input" type="file" data-upload-doc multiple />
        </div>
        <div class="doc-list">
          ${uploadedDocs.length ? uploadedDocs.map(renderCreateDoc).join("") : `<div class="empty-note">未上传参考文档，仍可创建报告。</div>`}
        </div>
      </section>
    </aside>
  `;
}

function renderCreateCenter() {
  const templates = templatesForIndustry();
  return `
    <article class="create-paper">
      <header class="create-head">
        <div>
          <div class="crumb">创建报告 / 选择模板</div>
          <h1>${state.createDraft.industry}报告模板</h1>
        </div>
        <span class="status-pill">${templates.length} 个模板</span>
      </header>
      <div class="template-list">
        ${templates.map(renderTemplateCard).join("")}
      </div>
    </article>
  `;
}

function renderCreateRightRail() {
  const template = activeTemplate();
  const checks = createChecks();
  const stats = templateStats(template);
  const uploadedCount = uploadedCreateDocs().length;
  const canCreate = checks.every((check) => check.level === "ok");
  return `
    <aside class="right-rail">
      <div class="right-stack">
        <section class="panel-card create-action-card">
          <header>
            <h3>创建检查</h3>
            <span class="status-pill ${canCreate ? "done" : "warn"}">${canCreate ? "可创建" : "待补充"}</span>
          </header>
          <div class="panel-body check-stack">
            ${checks.map((check) => `
              <div class="check-line">
                <span class="pulse ${check.level === "ok" ? "" : "running"}"></span>
                <span>${check.message}</span>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="panel-card">
          <header>
            <h3>模板影响</h3>
            <span class="small-note">进入编辑页后生效</span>
          </header>
          <div class="panel-body impact-grid">
            <div>
              <strong>${stats.total}</strong>
              <span>总章节</span>
            </div>
            <div>
              <strong>${stats.promptReady}</strong>
              <span>Prompt 已配</span>
            </div>
            <div>
              <strong>${uploadedCount}</strong>
              <span>上传文档</span>
            </div>
          </div>
        </section>

        <section class="panel-card">
          <header>
            <h3>下一步</h3>
            <span class="status-pill done">章节编辑</span>
          </header>
          <div class="panel-body">
            <div class="next-step-list">
              <div>模板章节会生成左侧目录。</div>
              <div>每章会生成默认 Prompt 与初稿状态。</div>
              <div>${uploadedCount ? `${uploadedCount} 份上传文档将进入参考资料池。` : "未上传文档时，仍可使用示例资料继续。"}</div>
            </div>
            <button class="primary-btn create-submit" data-action="create-report">确认创建报告</button>
          </div>
        </section>
      </div>
    </aside>
  `;
}

function renderTemplateCard(template) {
  const selected = template.id === state.createDraft.templateId;
  const stats = templateStats(template);
  return `
    <button class="template-card ${selected ? "active" : ""}" data-template="${template.id}">
      <div class="template-card-head">
        <div>
          <h2>${template.name}</h2>
          <p>${template.summary}</p>
        </div>
        <span class="status-pill ${selected ? "done" : ""}">${selected ? "已选择" : `${stats.total} 章`}</span>
      </div>
      <div class="template-chapters">
        ${template.chapters.map((chapter) => `
          <span>${chapter.title}</span>
        `).join("")}
      </div>
    </button>
  `;
}

function renderCreateDoc(doc) {
  return `
    <article class="doc-card doc-uploaded">
      <span class="doc-file">
        <span class="doc-name">${doc.name}</span>
        <span class="doc-type">${doc.type}</span>
      </span>
      <div class="doc-meta">${doc.excerpt}</div>
      <button class="quiet-btn doc-delete-btn" data-delete-doc="${doc.id}">移除</button>
    </article>
  `;
}

function uploadedCreateDocs() {
  return state.createDraft.uploadedDocIds
    .map((id) => sourceDocs.find((doc) => doc.id === id))
    .filter(Boolean);
}

function templateStats(template = activeTemplate()) {
  const chapters = template?.chapters || [];
  return {
    total: chapters.length,
    promptReady: chapters.filter((chapter) => chapter.prompt).length,
  };
}

function createChecks() {
  const draft = state.createDraft;
  const template = activeTemplate();
  return [
    {
      level: draft.name.trim() ? "ok" : "warn",
      message: draft.name.trim() ? "报告名称已填写。" : "请先填写报告名称。",
    },
    {
      level: template ? "ok" : "warn",
      message: template ? "已选择可用模板。" : "请选择一个报告模板。",
    },
    {
      level: "ok",
      message: draft.uploadedDocIds.length ? "参考文档已加入创建流程。" : "参考文档为可选项，可稍后补充。",
    },
  ];
}

function fillSampleCreate() {
  state.createDraft.name = `${state.createDraft.industry}行业风险研究报告`;
  showToast("已填入示例报告名称");
}

function createReport() {
  const checks = createChecks();
  if (checks.some((check) => check.level !== "ok")) {
    showToast("请先补齐创建报告所需信息");
    return;
  }

  const template = activeTemplate();
  const stamp = currentDateTime();
  reports.unshift({
    id: `R${Date.now()}`,
    name: state.createDraft.name.trim(),
    industry: state.createDraft.industry,
    year: state.createDraft.year,
    language: state.createDraft.language,
    initiator: "张三",
    createdAt: stamp,
    updatedAt: stamp,
    updatedBy: "张三",
    status: "draft",
    templateId: template.id,
  });
  state.project = {
    name: state.createDraft.name.trim(),
    industry: state.createDraft.industry,
    year: state.createDraft.year,
    language: state.createDraft.language,
  };
  state.screen = "workspace";
  state.mode = "editor";
  initSections(template, state.createDraft.uploadedDocIds);
  resetCreateDraft();
  showToast("报告已创建，已进入章节编辑");
}

function resetCreateDraft() {
  state.createDraft = {
    name: "",
    industry: "数据中心",
    year: "2026",
    language: "中文",
    templateId: "dc-risk",
    uploadedDocIds: [],
  };
}

function renderLeftRail() {
  return `
    <aside class="left-rail">
      <section class="rail-section">
        <div class="section-heading">
          <h2>报告项目</h2>
          <span class="small-note">可编辑</span>
        </div>
        <div class="project-grid">
          ${projectField("name", "名称", state.project.name)}
          ${projectField("industry", "行业", state.project.industry)}
          ${projectField("year", "年份", state.project.year)}
          <div class="field">
            <label>语言</label>
            <select data-project-field="language">
              ${["中文", "English", "双语"].map((lang) => `<option ${state.project.language === lang ? "selected" : ""}>${lang}</option>`).join("")}
            </select>
          </div>
        </div>
      </section>
      <section class="rail-section">
        <div class="section-heading">
          <h2>参考文档</h2>
          <span class="small-note">${currentSection().selectedSourceIds.length} / ${sourceDocs.length} 已选</span>
        </div>
        <div class="upload-row">
          <button class="quiet-btn" data-action="upload-doc">上传文档</button>
          <input class="file-input" type="file" data-upload-doc multiple />
        </div>
        <div class="doc-list">
          ${sourceDocs.map(renderDoc).join("")}
        </div>
      </section>
    </aside>
  `;
}

function projectField(field, label, value) {
  return `
    <div class="field">
      <label>${label}</label>
      <input data-project-field="${field}" value="${escapeAttr(value)}" />
    </div>
  `;
}

function renderDoc(doc) {
  const checked = currentSection().selectedSourceIds.includes(doc.id);
  if (doc.uploaded) {
    return `
      <article class="doc-card doc-uploaded">
        <label class="doc-option">
          <input type="checkbox" data-source-doc="${doc.id}" ${checked ? "checked" : ""} />
          <span class="doc-file">
            <span class="doc-name">${doc.name}</span>
            <span class="doc-type">${doc.type}</span>
          </span>
        </label>
        <button class="quiet-btn doc-delete-btn" data-delete-doc="${doc.id}">移除</button>
      </article>
    `;
  }

  return `
    <label class="doc-card doc-option">
      <input type="checkbox" data-source-doc="${doc.id}" ${checked ? "checked" : ""} />
      <span class="doc-file">
        <span class="doc-name">${doc.name}</span>
        <span class="doc-type">${doc.type}</span>
      </span>
    </label>
  `;
}

function renderChapterButton(item) {
  const section = state.sections[item.id];
  const version = currentVersion(section);
  const statusClass = version.content ? "done" : "warn";
  const statusText = version.content ? `${section.versions.length} 版` : "待生成";
  return `
    <button class="chapter-btn ${state.selectedId === item.id ? "active" : ""}" data-section="${item.id}">
      <div class="chapter-main">
        <span class="chapter-title">${item.title}</span>
        <span class="status-pill ${statusClass}">${statusText}</span>
      </div>
      <div class="chapter-meta">${version.summary}</div>
    </button>
  `;
}

function renderEditor() {
  const section = currentSection();
  const version = currentVersion(section);
  return `
    <div class="doc-toolbar">
      <div class="chapter-switcher">
        <div class="crumb">报告 / ${state.project.name}</div>
        <label>
          <span>当前章节</span>
          <select data-section-select>
            ${reportTemplate.map((item) => {
              const sectionItem = state.sections[item.id];
              const versionItem = currentVersion(sectionItem);
              const status = versionItem.content ? `${sectionItem.versions.length}版` : "待生成";
              return `<option value="${item.id}" ${state.selectedId === item.id ? "selected" : ""}>${item.title} · ${status}</option>`;
            }).join("")}
          </select>
        </label>
      </div>
      <div class="prompt-tools">
        <button class="quiet-btn" data-action="save-manual">保存人工版本</button>
        <button class="quiet-btn" data-action="copy-section">复制章节</button>
      </div>
    </div>
    <article class="editor-paper">
      <header class="editor-head">
        <h1>${section.title}</h1>
        <div class="meta-row">
          <span class="meta-chip">当前版本：${version.label}</span>
          <span class="meta-chip">状态：${version.status === "confirmed" ? "已确认" : "草稿"}</span>
          <span class="meta-chip">来源：${version.sources.join("、")}</span>
        </div>
      </header>
      <div class="content-editor" contenteditable="true" data-editor="content">
        ${version.content || `<h2>${section.title}</h2><p>该章节尚未生成内容。请在右侧确认 prompt 后点击“生成当前章节”。</p>`}
      </div>
    </article>
  `;
}

function renderRightRail() {
  const section = currentSection();
  const version = currentVersion(section);
  return `
    <aside class="right-rail">
      <div class="right-stack">
        <section class="panel-card">
          <header>
            <h3>AI 章节助手</h3>
            <span class="status-pill ${section.isGenerating ? "warn" : "done"}">${section.isGenerating ? "生成中" : "就绪"}</span>
          </header>
          <div class="panel-body">
            <div class="generation-state">
              <span class="pulse ${section.isGenerating ? "running" : ""}"></span>
              <span>${section.isGenerating ? "正在基于参考资料生成新版本" : "当前章节可生成、重生成或人工保存"}</span>
            </div>
            <div class="generation-tools">
              <button class="primary-btn" data-action="generate" ${section.isGenerating ? "disabled" : ""}>生成当前章节</button>
              <button class="ghost-btn" data-action="reset-prompt">恢复默认 Prompt</button>
            </div>
          </div>
        </section>

        <section class="panel-card">
          <header>
            <h3>章节 Prompt</h3>
            <span class="small-note">${stripHtml(section.prompt).length} 字</span>
          </header>
          <div class="panel-body">
            <div class="prompt-helper-bar">
              <span>用结构化字段生成更稳定的章节 prompt</span>
              <button class="quiet-btn" data-action="open-prompt-modal">AI 辅助生成</button>
            </div>
            <div class="field">
              <textarea data-editor="prompt">${section.prompt}</textarea>
            </div>
          </div>
        </section>

        ${renderSectionOutputOptions(section)}

        <section class="panel-card">
          <header>
            <h3>当前版本信息</h3>
            <span class="status-pill ${version.status === "confirmed" ? "done" : "warn"}">${version.label}</span>
          </header>
          <div class="panel-body">
            <div class="doc-meta">
              生成时间：${version.time}<br />
              创建方式：${version.author}<br />
              版本摘要：${version.summary}<br />
              来源标签：${version.sources.join("、")}
            </div>
          </div>
        </section>

        <section class="panel-card">
          <header>
            <h3>历史版本</h3>
            <span class="small-note">${section.versions.length} 个版本</span>
          </header>
          <div class="panel-body version-list">
            ${section.versions.slice().reverse().map((item) => renderVersion(item, section.currentVersionId)).join("")}
          </div>
        </section>
      </div>
    </aside>
  `;
}

function renderSectionOutputOptions(section) {
  const outputOptions = ensureSectionOutputOptions(section);
  return `
    <section class="panel-card output-options-card">
      <header>
        <h3>输出要求</h3>
        <span class="small-note">正文后追加</span>
      </header>
      <div class="panel-body output-options">
        <label class="toggle-row">
          <span>
            <strong>是否生成表格</strong>
            <em>配置表头、字段描述和主键</em>
          </span>
          <input type="checkbox" data-output-toggle="tablesEnabled" ${outputOptions.tablesEnabled ? "checked" : ""} />
        </label>
        ${outputOptions.tablesEnabled ? renderOutputTables(section) : ""}

        <label class="toggle-row">
          <span>
            <strong>是否引用图表</strong>
            <em>从已勾选参考文档中选择图表来源</em>
          </span>
          <input type="checkbox" data-output-toggle="chartsEnabled" ${outputOptions.chartsEnabled ? "checked" : ""} />
        </label>
        ${outputOptions.chartsEnabled ? renderOutputCharts(section) : ""}
      </div>
    </section>
  `;
}

function renderOutputTables(section) {
  const outputOptions = ensureSectionOutputOptions(section);
  return `
    <div class="output-config-list">
      ${outputOptions.tables.map((table, tableIndex) => `
        <article class="output-config-card">
          <div class="output-card-head">
            <strong>表格 ${tableIndex + 1}</strong>
            <button class="quiet-btn mini-btn" data-delete-output-table="${tableIndex}">删除</button>
          </div>
          <div class="field compact-field">
            <label>表格名称</label>
            <input data-table-title="${tableIndex}" value="${escapeAttr(table.title || "")}" placeholder="例如：区域市场关键指标表" />
          </div>
          <div class="table-field-list">
            ${table.fields.map((field, fieldIndex) => `
              <div class="table-field-row">
                <input data-table-field="name" data-table-index="${tableIndex}" data-field-index="${fieldIndex}" value="${escapeAttr(field.name || "")}" placeholder="表头" />
                <textarea data-table-field="description" data-table-index="${tableIndex}" data-field-index="${fieldIndex}" placeholder="字段描述">${escapeHtml(field.description || "")}</textarea>
                <label class="primary-key-option">
                  <input type="radio" name="primary-${state.selectedId}-${tableIndex}" data-table-field="primary" data-table-index="${tableIndex}" data-field-index="${fieldIndex}" ${field.primary ? "checked" : ""} />
                  主键
                </label>
                <button class="quiet-btn mini-btn" data-delete-table-field="${tableIndex}:${fieldIndex}">移除</button>
              </div>
            `).join("")}
          </div>
          <button class="quiet-btn mini-btn" data-add-table-field="${tableIndex}">添加字段</button>
        </article>
      `).join("")}
      <button class="ghost-btn add-output-btn" data-add-output-table>添加表格</button>
    </div>
  `;
}

function renderOutputCharts(section) {
  const outputOptions = ensureSectionOutputOptions(section);
  const selectedDocs = section.selectedSourceIds
    .map((id) => sourceDocs.find((doc) => doc.id === id))
    .filter(Boolean);
  return `
    <div class="output-config-list">
      ${selectedDocs.length ? "" : `<div class="empty-note">请先在左侧勾选参考文档，再配置图表引用。</div>`}
      ${outputOptions.charts.map((chart, chartIndex) => `
        <article class="output-config-card">
          <div class="output-card-head">
            <strong>引用图表 ${chartIndex + 1}</strong>
            <button class="quiet-btn mini-btn" data-delete-output-chart="${chartIndex}">删除</button>
          </div>
          <div class="field compact-field">
            <label>参考文档</label>
            <select data-chart-field="sourceDocId" data-chart-index="${chartIndex}" ${selectedDocs.length ? "" : "disabled"}>
              ${selectedDocs.length
                ? selectedDocs.map((doc) => `<option value="${doc.id}" ${chart.sourceDocId === doc.id ? "selected" : ""}>${escapeHtml(doc.name)}</option>`).join("")
                : `<option value="">未选择参考文档</option>`}
            </select>
          </div>
          <div class="field compact-field">
            <label>图表说明</label>
            <textarea data-chart-field="description" data-chart-index="${chartIndex}" placeholder="建议明确图表的章节位置及名称">${escapeHtml(chart.description || "")}</textarea>
          </div>
        </article>
      `).join("")}
      <button class="ghost-btn add-output-btn" data-add-output-chart ${selectedDocs.length ? "" : "disabled"}>添加引用图表</button>
    </div>
  `;
}

function renderPromptModal() {
  const section = currentSection();
  const fields = [
    { key: "objective", label: "写作目标", placeholder: "例如：判断该章节需要回答的核心研究目的" },
    { key: "audience", label: "阅读对象", placeholder: "例如：投行内部行业研究团队、风控委员会" },
    { key: "coreQuestions", label: "核心问题", placeholder: "例如：本章节必须回答的 2-3 个关键问题" },
    { key: "analysisDimensions", label: "分析维度", placeholder: "例如：市场规模、供需、政策、竞争、财务风险" },
    { key: "sourceRequirements", label: "资料与口径要求", placeholder: "例如：优先引用政策汇编和运营商样本池，注明预测口径" },
    { key: "outputFormat", label: "输出结构", placeholder: "例如：先结论后论据，3 段正文 + 风险提示清单" },
  ];

  return `
    <div class="modal-backdrop" data-action="close-prompt-modal">
      <section class="prompt-modal" role="dialog" aria-modal="true" aria-label="AI 辅助生成 Prompt" data-modal-panel>
        <header>
          <div>
            <span class="small-note">当前章节</span>
            <h2>${section.title}</h2>
          </div>
          <button class="quiet-btn" data-action="close-prompt-modal">关闭</button>
        </header>
        <div class="modal-intro">
          填写这些字段后，系统会结合报告名称、行业、年份、语言和当前章节，生成一段更适合提示词工程的章节 prompt。
        </div>
        <div class="prompt-field-grid">
          ${fields.map((field) => `
            <label class="field">
              <span>${field.label}</span>
              <textarea data-prompt-draft="${field.key}" placeholder="${field.placeholder}">${state.promptDraft[field.key]}</textarea>
            </label>
          `).join("")}
        </div>
        <footer>
          <button class="ghost-btn" data-action="clear-prompt-draft">清空字段</button>
          <button class="primary-btn" data-action="ai-generate-prompt">AI 生成 Prompt</button>
        </footer>
      </section>
    </div>
  `;
}

function renderTemplatePromptModal() {
  const draft = state.templateEditor.draft;
  const chapter = selectedTemplateChapter();
  if (!draft || !chapter) return "";
  const fields = [
    { key: "objective", label: "写作目标", placeholder: "例如：沉淀本章节可复用的投研写作任务" },
    { key: "audience", label: "阅读对象", placeholder: "例如：投行内部行业研究团队、模板管理员" },
    { key: "coreQuestions", label: "核心问题", placeholder: "例如：本章节必须回答的 2-3 个关键问题" },
    { key: "analysisDimensions", label: "分析维度", placeholder: "例如：市场规模、政策、竞争、财务、风险" },
    { key: "sourceRequirements", label: "资料与口径要求", placeholder: "例如：优先引用监管文件、公司资料和第三方报告，注明预测口径" },
    { key: "outputFormat", label: "输出结构", placeholder: "例如：先结论后论据，正文 + 风险提示 + 待复核事项" },
  ];

  return `
    <div class="modal-backdrop" data-action="close-template-prompt-modal">
      <section class="prompt-modal" role="dialog" aria-modal="true" aria-label="AI 辅助生成模板章节 Prompt" data-modal-panel>
        <header>
          <div>
            <span class="small-note">模板章节</span>
            <h2>${chapter.title || "未命名章节"}</h2>
          </div>
          <button class="quiet-btn" data-action="close-template-prompt-modal">关闭</button>
        </header>
        <div class="modal-intro">
          填写结构化信息后，系统会结合模板名称、行业、模板简介和当前章节描述，生成可复用的章节 Prompt。
        </div>
        <div class="prompt-field-grid">
          ${fields.map((field) => `
            <label class="field">
              <span>${field.label}</span>
              <textarea data-template-prompt-draft="${field.key}" placeholder="${field.placeholder}">${state.templatePromptDraft[field.key]}</textarea>
            </label>
          `).join("")}
        </div>
        <footer>
          <button class="ghost-btn" data-action="clear-template-prompt-draft">清空字段</button>
          <button class="primary-btn" data-action="ai-generate-template-prompt">AI 生成 Prompt</button>
        </footer>
      </section>
    </div>
  `;
}

function renderVersion(version, currentId) {
  return `
    <article class="version-card ${version.id === currentId ? "current" : ""}">
      <div class="version-main">
        <span class="version-title">${version.label}</span>
        <span class="status-pill ${version.status === "confirmed" ? "done" : "warn"}">${version.status === "confirmed" ? "已确认" : "草稿"}</span>
      </div>
      <div class="version-meta">${version.time}<br />${version.summary}</div>
      <button data-version="${version.id}" ${version.id === currentId ? "disabled" : ""}>设为当前版本</button>
    </article>
  `;
}

function renderPreview() {
  const checks = exportChecks();
  return `
    <article class="preview-paper">
      <header class="preview-title">
        <h1>${state.project.name}</h1>
        <div class="meta-row">
          <span class="meta-chip">行业：${state.project.industry}</span>
          <span class="meta-chip">年份：${state.project.year}</span>
          <span class="meta-chip">语言：${state.project.language}</span>
          <span class="meta-chip">当前章节版本合并预览</span>
        </div>
      </header>
      ${reportTemplate.map((item) => {
        const section = state.sections[item.id];
        const version = currentVersion(section);
        const content = version.content || `<p class="empty">该章节尚未生成。导出前建议生成并确认版本。</p>`;
        return `<section class="preview-section">${content}</section>`;
      }).join("")}
    </article>
    <div class="export-dock">
      <div class="export-dock-inner">
        <div class="check-list">
          ${checks.map((check) => `
            <div class="check-item">
              <strong>${check.title}</strong>
              ${check.message}
            </div>
          `).join("")}
        </div>
        <div class="export-actions">
          <button class="ghost-btn" data-action="export-word">导出 Word</button>
          <button class="primary-btn" data-action="export-pdf">导出 PDF</button>
        </div>
      </div>
    </div>
  `;
}

function renderAiMap() {
  return `
    <article class="map-paper">
      <h1>AI 调用地图</h1>
      <p class="doc-meta">该页面用于评估 demo 中所有 AI 介入点的输入、输出、难度和瓶颈，帮助后续从模拟流程切换到真实 AI 服务。</p>
      <div class="ai-grid">
        ${aiScenarios.map((item) => `
          <section class="ai-card">
            <h3>${item.title}</h3>
            <p><strong>输入：</strong>${item.input}</p>
            <p><strong>输出：</strong>${item.output}</p>
            <p><strong>瓶颈：</strong>${item.bottleneck}</p>
            <div class="ai-tags">
              <span class="status-pill ${item.difficulty === "高" ? "danger" : item.difficulty === "中高" ? "warn" : "done"}">难度 ${item.difficulty}</span>
              <span class="status-pill">需人工复核</span>
            </div>
          </section>
        `).join("")}
      </div>
    </article>
  `;
}

function bindEvents() {
  bindCitationPreview();

  document.querySelectorAll("[data-screen]").forEach((button) => {
    button.addEventListener("click", () => {
      state.screen = button.dataset.screen;
      if (state.screen === "management") state.managementTab = state.managementTab || "templates";
      render();
    });
  });

  document.querySelectorAll("[data-management-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.managementTab = button.dataset.managementTab;
      render();
    });
  });

  document.querySelectorAll("[data-template-filter]").forEach((input) => {
    input.addEventListener("input", () => {
      state.templateFilters[input.dataset.templateFilter] = input.value;
      render();
    });
    input.addEventListener("change", () => {
      state.templateFilters[input.dataset.templateFilter] = input.value;
      render();
    });
  });

  document.querySelectorAll("[data-template-action]").forEach((button) => {
    button.addEventListener("click", () => handleTemplateAction(button.dataset.templateAction, button.dataset.templateId));
  });

  document.querySelectorAll("[data-approval-action]").forEach((button) => {
    button.addEventListener("click", () => handleApprovalAction(button.dataset.approvalAction, button.dataset.applicationId));
  });

  document.querySelectorAll("[data-source-report]").forEach((button) => {
    button.addEventListener("click", () => openSourceReport(button.dataset.sourceReport));
  });

  bindTemplateEditorEvents();

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      render();
    });
  });

  document.querySelectorAll("[data-create-field]").forEach((input) => {
    const updateCreateField = (shouldRender) => {
      const field = input.dataset.createField;
      state.createDraft[field] = input.value;
      if (field === "industry") {
        const firstTemplate = templatesForIndustry(input.value)[0];
        state.createDraft.templateId = firstTemplate?.id || "";
        if (!state.createDraft.name.trim()) {
          state.createDraft.name = `${input.value}行业风险研究报告`;
        }
      }
      if (shouldRender) render();
    };

    input.addEventListener("input", () => updateCreateField(false));
    input.addEventListener("change", () => updateCreateField(true));
  });

  document.querySelectorAll("[data-template]").forEach((button) => {
    button.addEventListener("click", () => {
      state.createDraft.templateId = button.dataset.template;
      render();
    });
  });

  document.querySelectorAll("[data-section]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedId = button.dataset.section;
      state.mode = "editor";
      render();
    });
  });

  const sectionSelect = document.querySelector("[data-section-select]");
  if (sectionSelect) {
    sectionSelect.addEventListener("change", () => {
      state.selectedId = sectionSelect.value;
      render();
    });
  }

  document.querySelectorAll("[data-project-field]").forEach((input) => {
    input.addEventListener("input", () => {
      state.project[input.dataset.projectField] = input.value;
    });
  });

  document.querySelectorAll("[data-source-doc]").forEach((input) => {
    input.addEventListener("change", () => {
      const section = currentSection();
      const sourceId = input.dataset.sourceDoc;
      if (input.checked && !section.selectedSourceIds.includes(sourceId)) {
        section.selectedSourceIds.push(sourceId);
      }
      if (!input.checked) {
        section.selectedSourceIds = section.selectedSourceIds.filter((id) => id !== sourceId);
      }
      normalizeOutputReferences(section);
      render();
    });
  });

  document.querySelectorAll("[data-delete-doc]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      deleteUploadedDoc(button.dataset.deleteDoc);
    });
  });

  document.querySelectorAll("[data-report-action]").forEach((button) => {
    button.addEventListener("click", () => {
      handleReportAction(button.dataset.reportAction, button.dataset.reportId);
    });
  });

  const transferUser = document.querySelector("[data-transfer-user]");
  if (transferUser) {
    transferUser.addEventListener("change", () => {
      state.transferModal.selectedUser = transferUser.value;
    });
  }

  const approvalRejectReason = document.querySelector("[data-approval-reject-reason]");
  if (approvalRejectReason) {
    approvalRejectReason.addEventListener("input", () => {
      state.approvalDetail.rejectReason = approvalRejectReason.value;
    });
  }

  const uploadInput = document.querySelector("[data-upload-doc]");
  if (uploadInput) {
    uploadInput.addEventListener("change", () => handleUploadedDocs(uploadInput.files));
  }

  const promptEditor = document.querySelector('[data-editor="prompt"]');
  if (promptEditor) {
    promptEditor.addEventListener("input", () => {
      currentSection().prompt = promptEditor.value;
      const version = currentVersion();
      version.prompt = promptEditor.value;
    });
  }

  bindOutputOptionEvents();

  const contentEditor = document.querySelector('[data-editor="content"]');
  if (contentEditor) {
    contentEditor.addEventListener("input", () => {
      const section = currentSection();
      currentVersion(section).content = contentEditor.innerHTML;
      section.dirty = true;
    });
  }

  document.querySelectorAll("[data-version]").forEach((button) => {
    button.addEventListener("click", () => {
      const section = currentSection();
      section.currentVersionId = button.dataset.version;
      showToast("已切换当前章节版本");
    });
  });

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action));
  });

  document.querySelectorAll("[data-prompt-draft]").forEach((input) => {
    input.addEventListener("input", () => {
      state.promptDraft[input.dataset.promptDraft] = input.value;
    });
  });

  document.querySelectorAll("[data-template-prompt-draft]").forEach((input) => {
    input.addEventListener("input", () => {
      state.templatePromptDraft[input.dataset.templatePromptDraft] = input.value;
    });
  });

  const modalPanel = document.querySelector("[data-modal-panel]");
  if (modalPanel) {
    modalPanel.addEventListener("click", (event) => event.stopPropagation());
  }
}

function bindOutputOptionEvents() {
  document.querySelectorAll("[data-output-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      const section = currentSection();
      const outputOptions = ensureSectionOutputOptions(section);
      outputOptions[input.dataset.outputToggle] = input.checked;
      if (input.dataset.outputToggle === "tablesEnabled" && input.checked && !outputOptions.tables.length) {
        outputOptions.tables.push(createBlankOutputTable());
      }
      if (input.dataset.outputToggle === "chartsEnabled" && input.checked && !outputOptions.charts.length) {
        outputOptions.charts.push(createBlankOutputChart(section));
      }
      render();
    });
  });

  document.querySelectorAll("[data-add-output-table]").forEach((button) => {
    button.addEventListener("click", () => {
      ensureSectionOutputOptions().tables.push(createBlankOutputTable());
      render();
    });
  });

  document.querySelectorAll("[data-delete-output-table]").forEach((button) => {
    button.addEventListener("click", () => {
      ensureSectionOutputOptions().tables.splice(Number(button.dataset.deleteOutputTable), 1);
      render();
    });
  });

  document.querySelectorAll("[data-table-title]").forEach((input) => {
    input.addEventListener("input", () => {
      const table = ensureSectionOutputOptions().tables[Number(input.dataset.tableTitle)];
      if (table) table.title = input.value;
    });
  });

  document.querySelectorAll("[data-add-table-field]").forEach((button) => {
    button.addEventListener("click", () => {
      const table = ensureSectionOutputOptions().tables[Number(button.dataset.addTableField)];
      if (!table) return;
      table.fields.push({ name: "", description: "", primary: !table.fields.length });
      render();
    });
  });

  document.querySelectorAll("[data-delete-table-field]").forEach((button) => {
    button.addEventListener("click", () => {
      const [tableIndex, fieldIndex] = button.dataset.deleteTableField.split(":").map(Number);
      const table = ensureSectionOutputOptions().tables[tableIndex];
      if (!table) return;
      table.fields.splice(fieldIndex, 1);
      if (!table.fields.some((field) => field.primary) && table.fields[0]) table.fields[0].primary = true;
      render();
    });
  });

  document.querySelectorAll("[data-table-field]").forEach((input) => {
    const updateTableField = (shouldRender = false) => {
      const table = ensureSectionOutputOptions().tables[Number(input.dataset.tableIndex)];
      const field = table?.fields[Number(input.dataset.fieldIndex)];
      if (!field) return;
      if (input.dataset.tableField === "primary") {
        table.fields.forEach((item) => {
          item.primary = false;
        });
        field.primary = input.checked;
      } else {
        field[input.dataset.tableField] = input.value;
      }
      if (shouldRender) render();
    };
    input.addEventListener("input", () => updateTableField(false));
    input.addEventListener("change", () => updateTableField(input.dataset.tableField === "primary"));
  });

  document.querySelectorAll("[data-add-output-chart]").forEach((button) => {
    button.addEventListener("click", () => {
      const section = currentSection();
      if (!section.selectedSourceIds.length) return;
      ensureSectionOutputOptions(section).charts.push(createBlankOutputChart(section));
      render();
    });
  });

  document.querySelectorAll("[data-delete-output-chart]").forEach((button) => {
    button.addEventListener("click", () => {
      ensureSectionOutputOptions().charts.splice(Number(button.dataset.deleteOutputChart), 1);
      render();
    });
  });

  document.querySelectorAll("[data-chart-field]").forEach((input) => {
    input.addEventListener("input", () => updateChartField(input));
    input.addEventListener("change", () => updateChartField(input));
  });
}

function updateChartField(input) {
  const chart = ensureSectionOutputOptions().charts[Number(input.dataset.chartIndex)];
  if (!chart) return;
  chart[input.dataset.chartField] = input.value;
}

function bindTemplateEditorEvents() {
  document.querySelectorAll("[data-template-draft-field]").forEach((input) => {
    input.addEventListener("input", () => {
      if (!state.templateEditor.draft) return;
      state.templateEditor.draft[input.dataset.templateDraftField] = input.value;
    });
    input.addEventListener("change", () => {
      if (!state.templateEditor.draft) return;
      state.templateEditor.draft[input.dataset.templateDraftField] = input.value;
      render();
    });
  });

  const newIndustryInput = document.querySelector("[data-new-industry]");
  if (newIndustryInput) {
    newIndustryInput.addEventListener("input", () => {
      state.templateEditor.newIndustryName = newIndustryInput.value;
    });
  }

  document.querySelectorAll("[data-editor-chapter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.templateEditor.selectedChapterId = button.dataset.editorChapter;
      render();
    });
    button.addEventListener("dragstart", () => {
      state.templateEditor.draggedChapterId = button.dataset.editorChapter;
    });
    button.addEventListener("dragover", (event) => event.preventDefault());
    button.addEventListener("drop", (event) => {
      event.preventDefault();
      reorderTemplateChapter(state.templateEditor.draggedChapterId, button.dataset.editorChapter);
    });
  });

  document.querySelectorAll("[data-template-chapter-field]").forEach((input) => {
    input.addEventListener("input", () => {
      const chapter = selectedTemplateChapter();
      if (!chapter) return;
      chapter[input.dataset.templateChapterField] = input.value;
    });
    input.addEventListener("change", () => {
      const chapter = selectedTemplateChapter();
      if (!chapter) return;
      chapter[input.dataset.templateChapterField] = input.value;
      render();
    });
  });
}

function bindCitationPreview() {
  const tooltip = document.querySelector("#citation-tooltip");
  if (!tooltip) return;

  const show = (target) => {
    const preview = target.getAttribute("data-preview");
    if (!preview) return;
    const rect = target.getBoundingClientRect();
    tooltip.textContent = preview;
    tooltip.style.left = `${Math.min(window.innerWidth - 24, Math.max(24, rect.left + rect.width / 2))}px`;
    tooltip.style.top = `${Math.max(16, rect.top - 12)}px`;
    tooltip.classList.add("show");
  };

  const hide = () => {
    tooltip.classList.remove("show");
  };

  document.querySelectorAll(".citation").forEach((citationEl) => {
    citationEl.addEventListener("mouseenter", () => show(citationEl));
    citationEl.addEventListener("mousemove", () => show(citationEl));
    citationEl.addEventListener("focus", () => show(citationEl));
    citationEl.addEventListener("mouseleave", hide);
    citationEl.addEventListener("blur", hide);
  });
}

function handleAction(action) {
  if (action === "fill-sample-create") fillSampleCreate();
  if (action === "create-report") createReport();
  if (action === "open-management") {
    state.screen = "management";
    render();
  }
  if (action === "close-transfer-modal") closeTransferModal();
  if (action === "confirm-transfer") confirmTransfer();
  if (action === "new-template") openTemplateEditor("create");
  if (action === "save-template") saveTemplateDraft();
  if (action === "add-industry") addTemplateIndustry();
  if (action === "add-template-chapter") addTemplateChapter();
  if (action === "delete-template-chapter") deleteTemplateChapter();
  if (action === "copy-template-chapter") copyTemplateChapter();
  if (action === "move-template-chapter-up") moveTemplateChapter(-1);
  if (action === "move-template-chapter-down") moveTemplateChapter(1);
  if (action === "generate-template-prompt") openTemplatePromptModal();
  if (action === "close-template-prompt-modal") closeTemplatePromptModal();
  if (action === "clear-template-prompt-draft") clearTemplatePromptDraft();
  if (action === "ai-generate-template-prompt") generateTemplatePromptFromDraft();
  if (action === "close-approval-detail") closeApprovalDetail();
  if (action === "approve-application") approveApplication(state.approvalDetail.applicationId);
  if (action === "reject-application") rejectApplication(state.approvalDetail.applicationId);
  if (action === "generate") generateSection();
  if (action === "reset-prompt") resetPrompt();
  if (action === "save-manual") saveManualVersion();
  if (action === "copy-section") copySection();
  if (action === "upload-doc") openUploadPicker();
  if (action === "open-prompt-modal") openPromptModal();
  if (action === "close-prompt-modal") closePromptModal();
  if (action === "clear-prompt-draft") clearPromptDraft();
  if (action === "ai-generate-prompt") generatePromptFromDraft();
  if (action === "check") {
    state.mode = "preview";
    render();
    showToast("已完成导出前检查");
  }
  if (action === "export-word") exportReport("Word");
  if (action === "export-pdf") exportReport("PDF");
}

function handleTemplateAction(action, templateId) {
  const template = managedTemplates().find((item) => item.id === templateId);
  if (!template) return;
  if (action === "edit") openTemplateEditor("edit", templateId);
  if (action === "copy") copyTemplate(template);
  if (action === "lock") lockTemplate(template);
  if (action === "unlock") unlockTemplate(template);
  if (action === "delete") deleteTemplate(template);
}

function openTemplateEditor(mode, templateId = "") {
  const source = mode === "edit"
    ? managedTemplates().find((template) => template.id === templateId)
    : createBlankTemplateDraft();
  if (!source) return;
  const draft = mode === "edit" ? cloneTemplate(source) : source;
  state.templateEditor = {
    mode,
    templateId: draft.id,
    selectedChapterId: draft.chapters[0]?.id || "",
    draft,
    newIndustryName: "",
    draggedChapterId: "",
  };
  state.screen = "template-editor";
  render();
}

function copyTemplate(template) {
  const copy = cloneTemplate(template);
  copy.id = `template-${Date.now()}`;
  copy.name = uniqueTemplateName(`${template.name} 副本`);
  copy.lockedBy = "";
  copy.updatedBy = currentUser.name;
  copy.updatedAt = currentDateTime();
  templateCatalog.unshift(copy);
  showToast(`已复制模板：${copy.name}`);
}

function uniqueTemplateName(baseName) {
  let nextName = baseName;
  let index = 2;
  while (templateNameExists(nextName)) {
    nextName = `${baseName} ${index}`;
    index += 1;
  }
  return nextName;
}

function lockTemplate(template) {
  template.lockedBy = currentUser.name;
  template.updatedBy = currentUser.name;
  template.updatedAt = currentDateTime();
  showToast(`已锁定模板：${template.name}`);
}

function unlockTemplate(template) {
  if (!canUnlockTemplate(template)) return;
  template.lockedBy = "";
  template.updatedBy = currentUser.name;
  template.updatedAt = currentDateTime();
  showToast(`已解锁模板：${template.name}`);
}

function deleteTemplate(template) {
  if (!canDeleteTemplate(template)) return;
  const index = templateCatalog.findIndex((item) => item.id === template.id);
  if (index >= 0) templateCatalog.splice(index, 1);
  showToast(`已删除模板：${template.name}`);
}

function saveTemplateDraft() {
  const draft = state.templateEditor.draft;
  if (!draft) return;
  draft.name = draft.name.trim();
  draft.industry = draft.industry.trim();
  draft.summary = draft.summary.trim();
  if (!draft.name) {
    showToast("请填写模板名称");
    return;
  }
  if (templateNameExists(draft.name, state.templateEditor.mode === "edit" ? draft.id : "")) {
    showToast("模板名称已存在，请更换名称");
    return;
  }
  if (!draft.chapters.length) {
    showToast("模板至少需要 1 个章节");
    return;
  }

  draft.updatedBy = currentUser.name;
  draft.updatedAt = currentDateTime();
  draft.chapters = draft.chapters.map((chapter, index) => ({
    ...chapter,
    title: chapter.title.trim() || `章节 ${index + 1}`,
    description: chapter.description.trim(),
    prompt: chapter.prompt.trim(),
  }));

  if (state.templateEditor.mode === "edit") {
    const index = templateCatalog.findIndex((template) => template.id === draft.id);
    if (index >= 0) templateCatalog[index] = cloneTemplate(draft);
  } else {
    templateCatalog.unshift(cloneTemplate(draft));
  }
  state.screen = "management";
  state.managementTab = "templates";
  showToast("模板已保存");
}

function addTemplateIndustry() {
  const industry = state.templateEditor.newIndustryName.trim();
  if (!industry || !state.templateEditor.draft) return;
  state.templateEditor.draft.industry = industry;
  state.templateEditor.newIndustryName = "";
  render();
  showToast(`已新增行业：${industry}`);
}

function addTemplateChapter() {
  const draft = state.templateEditor.draft;
  if (!draft) return;
  const chapter = {
    id: `chapter-${Date.now()}`,
    title: `章节 ${draft.chapters.length + 1}`,
    level: 1,
    description: "说明本章节的分析目标、内容边界和引用资料要求。",
    prompt: "请以投行内部行业研究报告的语气撰写本章节，要求结论清晰、表达审慎，并列示待复核事项。",
  };
  draft.chapters.push(chapter);
  state.templateEditor.selectedChapterId = chapter.id;
  render();
}

function deleteTemplateChapter() {
  const draft = state.templateEditor.draft;
  if (!draft || draft.chapters.length <= 1) {
    showToast("模板至少需要保留 1 个章节");
    return;
  }
  draft.chapters = draft.chapters.filter((chapter) => chapter.id !== state.templateEditor.selectedChapterId);
  state.templateEditor.selectedChapterId = draft.chapters[0]?.id || "";
  render();
}

function copyTemplateChapter() {
  const draft = state.templateEditor.draft;
  const chapter = selectedTemplateChapter();
  if (!draft || !chapter) return;
  const index = draft.chapters.findIndex((item) => item.id === chapter.id);
  const copy = {
    ...chapter,
    id: `chapter-${Date.now()}`,
    title: `${chapter.title} 副本`,
  };
  draft.chapters.splice(index + 1, 0, copy);
  state.templateEditor.selectedChapterId = copy.id;
  render();
}

function moveTemplateChapter(direction) {
  const draft = state.templateEditor.draft;
  if (!draft) return;
  const index = draft.chapters.findIndex((chapter) => chapter.id === state.templateEditor.selectedChapterId);
  const nextIndex = index + direction;
  if (index < 0 || nextIndex < 0 || nextIndex >= draft.chapters.length) return;
  const [chapter] = draft.chapters.splice(index, 1);
  draft.chapters.splice(nextIndex, 0, chapter);
  render();
}

function reorderTemplateChapter(sourceId, targetId) {
  const draft = state.templateEditor.draft;
  if (!draft || !sourceId || !targetId || sourceId === targetId) return;
  const sourceIndex = draft.chapters.findIndex((chapter) => chapter.id === sourceId);
  const targetIndex = draft.chapters.findIndex((chapter) => chapter.id === targetId);
  if (sourceIndex < 0 || targetIndex < 0) return;
  const [chapter] = draft.chapters.splice(sourceIndex, 1);
  draft.chapters.splice(targetIndex, 0, chapter);
  state.templateEditor.draggedChapterId = "";
  render();
}

function openTemplatePromptModal() {
  const draft = state.templateEditor.draft;
  const chapter = selectedTemplateChapter();
  if (!draft || !chapter) return;
  state.templatePromptDraft = {
    objective: `生成“${chapter.title || "未命名章节"}”章节的模板默认 Prompt`,
    audience: state.templatePromptDraft.audience || "投行内部行业研究团队",
    coreQuestions: state.templatePromptDraft.coreQuestions,
    analysisDimensions: state.templatePromptDraft.analysisDimensions,
    sourceRequirements: state.templatePromptDraft.sourceRequirements,
    outputFormat: state.templatePromptDraft.outputFormat,
  };
  state.templatePromptModalOpen = true;
  render();
}

function closeTemplatePromptModal() {
  state.templatePromptModalOpen = false;
  render();
}

function clearTemplatePromptDraft() {
  state.templatePromptDraft = {
    objective: "",
    audience: "投行内部行业研究团队",
    coreQuestions: "",
    analysisDimensions: "",
    sourceRequirements: "",
    outputFormat: "",
  };
  render();
}

function generateTemplatePromptFromDraft() {
  const draft = state.templateEditor.draft;
  const chapter = selectedTemplateChapter();
  if (!draft || !chapter) return;
  const promptDraft = state.templatePromptDraft;
  const fallbackQuestions = "说明本章节需要覆盖的核心结论、关键论据、主要风险和待复核事项。";
  const fallbackDimensions = "市场规模、供需关系、政策监管、竞争格局、客户结构、财务表现和风险因素。";
  const fallbackSources = "优先使用已上传参考资料、监管政策、公司公告和第三方研究报告；涉及预测和市场规模时必须标注口径限制。";
  const fallbackFormat = "采用投研报告写法：先给结论，再展开论据，最后列出风险提示和待复核事项。";
  chapter.prompt = [
    `你是一名投行内部行业研究分析师，请为模板《${draft.name || "未命名模板"}》撰写“${chapter.title || "未命名章节"}”章节的默认 Prompt。`,
    `行业：${draft.industry || "未选择行业"}。`,
    `模板简介：${draft.summary || "暂无简介，请保持通用审慎表达。"}`,
    `章节内容描述：${chapter.description || "请覆盖本章节核心问题、关键分析维度和待复核事项。"}`,
    `写作目标：${promptDraft.objective || `沉淀“${chapter.title || "未命名章节"}”章节可复用的投研写作任务。`}`,
    `阅读对象：${promptDraft.audience || "投行内部行业研究团队"}。`,
    `核心问题：${promptDraft.coreQuestions || fallbackQuestions}`,
    `分析维度：${promptDraft.analysisDimensions || fallbackDimensions}`,
    `资料与口径要求：${promptDraft.sourceRequirements || fallbackSources}`,
    `输出结构：${promptDraft.outputFormat || fallbackFormat}`,
    "输出要求：先给结论，再展开论据；区分事实、推断和待验证事项；避免营销化表达；不得编造具体数值或来源；保留引用标注位置。",
  ].join("\n");
  state.templatePromptModalOpen = false;
  render();
  showToast("已生成章节 Prompt");
}

function handleApprovalAction(action, applicationId) {
  if (action === "view") openApprovalDetail(applicationId);
  if (action === "approve") approveApplication(applicationId);
  if (action === "reject") openApprovalDetail(applicationId);
}

function openApprovalDetail(applicationId) {
  state.approvalDetail = {
    open: true,
    applicationId,
    rejectReason: "",
  };
  render();
}

function closeApprovalDetail() {
  state.approvalDetail = {
    open: false,
    applicationId: "",
    rejectReason: "",
  };
  render();
}

function approveApplication(applicationId) {
  const application = approvalApplications.find((item) => item.id === applicationId);
  if (!application || application.status !== "pending") return;
  const template = {
    id: `approved-template-${Date.now()}`,
    name: uniqueTemplateName(application.templateName),
    industry: application.industry,
    summary: application.summary,
    chapters: application.chapters.map((chapter) => ({ ...chapter })),
    lockedBy: "",
    updatedBy: currentUser.name,
    updatedAt: currentDateTime(),
  };
  templateCatalog.unshift(template);
  application.status = "approved";
  application.reviewer = currentUser.name;
  application.reviewedAt = currentDateTime();
  closeApprovalDetail();
  state.managementTab = "templates";
  showToast(`已同意申请并创建模板：${template.name}`);
}

function rejectApplication(applicationId) {
  const application = approvalApplications.find((item) => item.id === applicationId);
  if (!application || application.status !== "pending") return;
  const reason = state.approvalDetail.rejectReason.trim();
  if (!reason) {
    showToast("拒绝前请填写原因");
    return;
  }
  application.status = "rejected";
  application.reviewer = currentUser.name;
  application.reviewedAt = currentDateTime();
  application.rejectReason = reason;
  closeApprovalDetail();
  showToast(`已拒绝申请：${application.templateName}`);
}

function handleReportAction(action, reportId) {
  if (action === "edit") openReport(reportId);
  if (action === "delete") deleteReport(reportId);
  if (action === "transfer") openTransferModal(reportId);
}

function openReport(reportId) {
  const report = reports.find((item) => item.id === reportId);
  if (!report) return;
  const template = templateCatalog.find((item) => item.id === report.templateId)
    || templatesForIndustry(report.industry)[0]
    || activeTemplate();

  state.project = {
    name: report.name,
    industry: report.industry,
    year: report.year,
    language: report.language,
  };
  state.createDraft.industry = report.industry;
  state.createDraft.templateId = template.id;
  state.createDraft.name = report.name;
  state.createDraft.year = report.year;
  state.createDraft.language = report.language;
  state.createDraft.uploadedDocIds = [];
  state.screen = "workspace";
  state.mode = "editor";
  initSections(template, []);
  showToast(`已打开报告：${report.name}`);
}

function openSourceReport(reportName) {
  const report = reports.find((item) => item.name === reportName);
  if (!report) {
    showToast("未找到对应来源报告");
    return;
  }
  closeApprovalDetail();
  openReport(report.id);
}

function deleteReport(reportId) {
  const index = reports.findIndex((item) => item.id === reportId);
  if (index < 0) return;
  const [deleted] = reports.splice(index, 1);
  showToast(`已删除报告：${deleted.name}`);
}

function openTransferModal(reportId) {
  const report = reports.find((item) => item.id === reportId);
  if (!report) return;
  const candidate = reportUsers.find((user) => user !== report.initiator) || "";
  state.transferModal = {
    open: true,
    reportId,
    selectedUser: candidate,
  };
  render();
}

function closeTransferModal() {
  state.transferModal = {
    open: false,
    reportId: "",
    selectedUser: "",
  };
  render();
}

function confirmTransfer() {
  const report = reports.find((item) => item.id === state.transferModal.reportId);
  if (!report || !state.transferModal.selectedUser) return;
  report.initiator = state.transferModal.selectedUser;
  report.updatedBy = "张三";
  report.updatedAt = currentDateTime();
  const name = report.name;
  closeTransferModal();
  showToast(`已移交发起人：${name}`);
}

function openUploadPicker() {
  document.querySelector("[data-upload-doc]")?.click();
}

function handleUploadedDocs(files) {
  if (!files || !files.length) return;
  Array.from(files).forEach((file) => {
    const extension = file.name.includes(".") ? file.name.split(".").pop().toUpperCase() : "FILE";
    const name = file.name.replace(/\.[^.]+$/, "");
    const id = `S${sourceDocs.length + 1}`;
    sourceDocs.push({
      id,
      name,
      type: extension,
      uploaded: true,
      excerpt: state.screen === "create" ? "创建阶段上传文档，将进入报告参考资料池。" : "新上传文档，已加入当前章节参考资料选择范围。",
    });
    if (state.screen === "create") {
      state.createDraft.uploadedDocIds.push(id);
    } else {
      const section = currentSection();
      section.selectedSourceIds.push(id);
    }
  });
  showToast(state.screen === "create" ? `已上传 ${files.length} 份文档` : `已上传 ${files.length} 份文档，并加入当前章节参考`);
}

function deleteUploadedDoc(docId) {
  const doc = sourceDocs.find((item) => item.id === docId);
  if (!doc?.uploaded) return;

  const docIndex = sourceDocs.findIndex((item) => item.id === docId);
  if (docIndex >= 0) sourceDocs.splice(docIndex, 1);

  state.createDraft.uploadedDocIds = state.createDraft.uploadedDocIds.filter((id) => id !== docId);
  Object.values(state.sections).forEach((section) => {
    section.selectedSourceIds = section.selectedSourceIds.filter((id) => id !== docId);
    normalizeOutputReferences(section);
    section.versions.forEach((version) => {
      version.sources = version.sources.filter((name) => name !== doc.name);
    });
  });

  showToast(`已移除参考文档：${doc.name}`);
}

function openPromptModal() {
  const section = currentSection();
  state.promptDraft = {
    objective: `生成“${section.title}”章节的投行内部研究报告正文`,
    audience: state.promptDraft.audience || "投行内部行业研究团队",
    coreQuestions: state.promptDraft.coreQuestions,
    analysisDimensions: state.promptDraft.analysisDimensions,
    sourceRequirements: state.promptDraft.sourceRequirements,
    outputFormat: state.promptDraft.outputFormat,
  };
  state.promptModalOpen = true;
  render();
}

function closePromptModal() {
  state.promptModalOpen = false;
  render();
}

function clearPromptDraft() {
  state.promptDraft = {
    objective: "",
    audience: "投行内部行业研究团队",
    coreQuestions: "",
    analysisDimensions: "",
    sourceRequirements: "",
    outputFormat: "",
  };
  render();
}

function generatePromptFromDraft() {
  const section = currentSection();
  const draft = state.promptDraft;
  const fallbackQuestions = "说明本章节的核心结论、关键论据、主要不确定性和需要人工复核的判断。";
  const fallbackDimensions = "市场规模、供需关系、政策监管、竞争格局、资本开支、风险因素。";
  const fallbackSources = "优先使用已解析参考文档；涉及预测、市场规模和政策表述时标注资料口径和待复核点。";
  const fallbackFormat = "采用投研报告写法：先给结论，再展开论据，最后列出风险提示和待复核事项。";

  const engineeredPrompt = [
    `你是一名投行内部行业研究分析师，请为《${state.project.name}》撰写“${section.title}”章节。`,
    `报告基础信息：行业=${state.project.industry}；年份=${state.project.year}；语言=${state.project.language}。`,
    `写作目标：${draft.objective || `完成“${section.title}”章节的专业研究正文。`}`,
    `阅读对象：${draft.audience || "投行内部行业研究团队"}。`,
    `核心问题：${draft.coreQuestions || fallbackQuestions}`,
    `分析维度：${draft.analysisDimensions || fallbackDimensions}`,
    `资料与口径要求：${draft.sourceRequirements || fallbackSources}`,
    `输出结构：${draft.outputFormat || fallbackFormat}`,
    "写作约束：语气审慎、避免营销化表达；区分事实、推断和待验证事项；正文中需要保留引用标注位置；不得编造具体数值或来源。",
  ].join("\n");

  section.prompt = engineeredPrompt;
  currentVersion(section).prompt = engineeredPrompt;
  state.promptModalOpen = false;
  showToast("已根据字段生成章节 prompt");
}

function generateSection() {
  const section = currentSection();
  const selectedSources = selectedSourceNames(section.selectedSourceIds);
  section.isGenerating = true;
  render();

  window.setTimeout(() => {
    const nextNumber = section.versions.length + 1;
    const id = `${section.id}-v${nextNumber}-${Date.now()}`;
    const version = {
      id,
      label: `V${nextNumber}`,
      time: new Date().toLocaleString("zh-CN", { hour12: false }),
      author: "AI 生成",
      summary: `根据当前 prompt 生成的第 ${nextNumber} 个章节版本。`,
      sources: selectedSources.length ? selectedSources : ["未选择参考文档"],
      status: "confirmed",
      content: buildContent(section.id, section.title, nextNumber, section),
      prompt: section.prompt,
    };
    section.versions.push(version);
    section.currentVersionId = id;
    section.isGenerating = false;
    section.dirty = false;
    showToast(`${section.title} 已生成新版本 ${version.label}`);
  }, 900);
}

function resetPrompt() {
  const section = currentSection();
  section.prompt = defaultPromptFor(section);
  currentVersion(section).prompt = section.prompt;
  showToast("已恢复该章节默认 prompt");
}

function saveManualVersion() {
  const section = currentSection();
  const current = currentVersion(section);
  const nextNumber = section.versions.length + 1;
  const id = `${section.id}-manual-${Date.now()}`;
  const manual = {
    id,
    label: `V${nextNumber}`,
    time: new Date().toLocaleString("zh-CN", { hour12: false }),
    author: "人工编辑",
    summary: "由研究员在正文编辑区手动保存的版本。",
    sources: current.sources,
    status: "draft",
    content: current.content,
    prompt: section.prompt,
  };
  section.versions.push(manual);
  section.currentVersionId = id;
  section.dirty = false;
  showToast("已保存人工编辑版本");
}

function copySection() {
  const text = stripHtml(currentVersion().content);
  navigator.clipboard?.writeText(text);
  showToast("章节正文已复制");
}

function exportReport(format) {
  const issues = exportChecks().filter((check) => check.level !== "ok");
  const stamp = new Date().toLocaleString("zh-CN", { hour12: false });
  state.exportLog.push({ format, stamp, issues: issues.length });
  showToast(`已模拟导出 ${format}。检查提示 ${issues.length} 项。`);
}

function completionCount() {
  return reportTemplate.filter((item) => currentVersion(state.sections[item.id]).content).length;
}

function exportChecks() {
  const missing = reportTemplate.filter((item) => !currentVersion(state.sections[item.id]).content);
  const drafts = reportTemplate.filter((item) => currentVersion(state.sections[item.id]).status !== "confirmed");
  const noSources = reportTemplate.filter((item) => state.sections[item.id].selectedSourceIds.length === 0);

  return [
    {
      title: missing.length ? "章节完整性：需处理" : "章节完整性：通过",
      message: missing.length ? `${missing.length} 个章节尚未生成。` : "所有章节已有当前版本。",
      level: missing.length ? "warn" : "ok",
    },
    {
      title: drafts.length ? "版本确认：需复核" : "版本确认：通过",
      message: drafts.length ? `${drafts.length} 个章节当前为草稿版本。` : "当前版本均为已确认状态。",
      level: drafts.length ? "warn" : "ok",
    },
    {
      title: noSources.length ? "参考文档：需选择" : "参考文档：通过",
      message: noSources.length ? `${noSources.length} 个章节未选择参考文档。` : "所有章节均已选择参考文档。",
      level: noSources.length ? "warn" : "ok",
    },
  ];
}

render();
