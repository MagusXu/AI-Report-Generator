const reportTemplate = [
  { id: "intro", title: "一、行业介绍", level: 1 },
  { id: "dc-category", title: "1. 数据中心分类", level: 2 },
  { id: "chain", title: "2. 行业产业链", level: 2 },
  { id: "model", title: "3. 运营模式", level: 2 },
  { id: "market", title: "二、产业市场情况", level: 1 },
  { id: "global-market", title: "1. 全球整体市场情况介绍", level: 2 },
  { id: "china-market", title: "2. 中国市场", level: 2 },
  { id: "hk-market", title: "3. 香港市场", level: 2 },
  { id: "sea-market", title: "4. 东南亚市场", level: 2 },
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

const sourceDocs = [
  { id: "S1", name: "2026 全球数据中心行业白皮书", type: "PDF", excerpt: "AI算力需求推动全球核心城市及周边区域的数据中心容量扩张。" },
  { id: "S2", name: "中国算力基础设施政策汇编", type: "DOCX", excerpt: "能耗指标、绿色电力和区域布局政策是项目落地的重要约束。" },
  { id: "S3", name: "亚太数据中心运营商样本池", type: "XLSX", excerpt: "样本运营商在香港、新加坡、马来西亚和印尼均有不同扩建节奏。" },
  { id: "S4", name: "主要云厂商资本开支跟踪", type: "CSV", excerpt: "头部云厂商资本开支仍是判断短期需求强度的领先指标。" },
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
  mode: "editor",
  selectedId: "intro",
  toast: "",
  exportLog: [],
  promptModalOpen: false,
  promptDraft: {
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
  sections: {},
};

function initSections() {
  reportTemplate.forEach((item, index) => {
    const defaultSourceIds = sourceDocs.slice(0, index > 8 ? 4 : 3).map((doc) => doc.id);
    const seedVersion = {
      id: `${item.id}-v1`,
      label: "V1",
      time: `2026-06-10 ${String(9 + Math.floor(index / 3)).padStart(2, "0")}:${String((index * 7) % 60).padStart(2, "0")}`,
      author: index > 9 ? "待生成" : "AI 初稿",
      summary: index > 9 ? "该章节尚未生成正式内容。" : "基于参考资料生成的投研口径初稿。",
      sources: index > 9 ? ["待补充资料"] : selectedSourceNames(defaultSourceIds),
      status: index > 9 ? "draft" : "confirmed",
      content: index > 9 ? "" : buildContent(item.id, item.title, 1),
      prompt: defaultPrompts[item.id],
    };

    state.sections[item.id] = {
      ...item,
      prompt: defaultPrompts[item.id],
      currentVersionId: seedVersion.id,
      selectedSourceIds: defaultSourceIds,
      versions: [seedVersion],
      isGenerating: false,
      dirty: false,
    };
  });
}

function buildContent(id, title, versionNumber) {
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
  app.innerHTML = `
    <div class="app-shell">
      ${renderTopbar()}
      <main class="workspace">
        ${renderLeftRail()}
        <section class="center-pane">
          ${state.mode === "editor" ? renderEditor() : ""}
          ${state.mode === "preview" ? renderPreview() : ""}
          ${state.mode === "map" ? renderAiMap() : ""}
        </section>
        ${renderRightRail()}
      </main>
      <div class="toast ${state.toast ? "show" : ""}">${state.toast}</div>
      <div id="citation-tooltip" class="citation-tooltip" role="tooltip"></div>
      ${state.promptModalOpen ? renderPromptModal() : ""}
    </div>
  `;
  bindEvents();
}

function renderTopbar() {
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
        <button class="ghost-btn" data-action="check">导出前检查</button>
        <button class="primary-btn" data-mode="preview">预览并导出</button>
      </div>
    </header>
  `;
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
      <input data-project-field="${field}" value="${value}" />
    </div>
  `;
}

function renderDoc(doc) {
  const checked = currentSection().selectedSourceIds.includes(doc.id);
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
    <button class="chapter-btn ${item.level === 2 ? "child" : ""} ${state.selectedId === item.id ? "active" : ""}" data-section="${item.id}">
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
              const prefix = item.level === 2 ? "　" : "";
              const sectionItem = state.sections[item.id];
              const versionItem = currentVersion(sectionItem);
              const status = versionItem.content ? `${sectionItem.versions.length}版` : "待生成";
              return `<option value="${item.id}" ${state.selectedId === item.id ? "selected" : ""}>${prefix}${item.title} · ${status}</option>`;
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

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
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
      render();
    });
  });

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

  const modalPanel = document.querySelector("[data-modal-panel]");
  if (modalPanel) {
    modalPanel.addEventListener("click", (event) => event.stopPropagation());
  }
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

function openUploadPicker() {
  document.querySelector("[data-upload-doc]")?.click();
}

function handleUploadedDocs(files) {
  if (!files || !files.length) return;
  const section = currentSection();
  Array.from(files).forEach((file) => {
    const extension = file.name.includes(".") ? file.name.split(".").pop().toUpperCase() : "FILE";
    const name = file.name.replace(/\.[^.]+$/, "");
    const id = `S${sourceDocs.length + 1}`;
    sourceDocs.push({
      id,
      name,
      type: extension,
      excerpt: "新上传文档，已加入当前章节参考资料选择范围。",
    });
    section.selectedSourceIds.push(id);
  });
  showToast(`已上传 ${files.length} 份文档，并加入当前章节参考`);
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
      content: buildContent(section.id, section.title, nextNumber),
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
  section.prompt = defaultPrompts[section.id];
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

initSections();
render();
