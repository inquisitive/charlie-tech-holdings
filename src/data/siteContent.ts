/**
 * Single source of truth for all copy, in English and Simplified Chinese.
 * Components read the active language via `useContent()` (see lang-context).
 * Verified figures / links can be swapped here without touching components.
 */

export type Lang = "en" | "zh";

export interface Division {
  tag: string;
  title: string;
  focus: string;
  capability: string;
}
export interface Labelled {
  title: string;
  body: string;
}
export interface Entity {
  name: string;
  domain?: string;
  body: string;
}

export interface SiteContent {
  brand: string;
  /** Label shown ON the toggle to switch to the other language. */
  toggleLabel: string;
  intro: { eyebrow: string; headline: string; subhead: string; microcopy: string };
  hero: {
    sectionLabel: string;
    headline: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metadataPill: string;
  };
  philosophy: { sectionLabel: string; lines: [string, string]; attribution: string };
  ecosystem: { sectionLabel: string; heading: string; intro: string; divisions: Division[] };
  operate: {
    sectionLabel: string;
    heading: string;
    points: Labelled[];
    metricsHeading: string;
    metrics: Labelled[];
  };
  entities: { sectionLabel: string; heading: string; intro: string; items: Entity[] };
  contact: {
    sectionLabel: string;
    heading: string;
    body: string;
    cta: string;
    emailLabel: string;
    email: string;
    addressLabel: string;
    address: string;
    wechatLabel: string;
    wechatHint: string;
  };
  footer: { tagline: string; rights: string };
}

const EMAIL = "nelson@charlie-holdings.ai";
const ADDRESS = "328 N Bridge Rd, #02-20 Raffles Hotel Arcade, Singapore 188719";

const en: SiteContent = {
  brand: "CHARLIE TECH HOLDINGS",
  toggleLabel: "中文",
  intro: {
    eyebrow: "CHARLIE TECH HOLDINGS",
    headline: "A Collected Intelligence.",
    subhead:
      "A global AI innovation collective — uniting legaltech intelligence, enterprise tokenized compute, and board-level AI advisory.",
    microcopy: "Scroll to enter",
  },
  hero: {
    sectionLabel: "01 — THE COLLECTIVE",
    headline: "Engineering the Architecture of Next-Generation Intelligence",
    sub: "Charlie Tech Holdings orchestrates vertical AI innovation across legal compliance, enterprise tokenized infrastructure, and executive AI advisory.",
    ctaPrimary: "Explore Our Ecosystem",
    ctaSecondary: "Partner With Us",
    metadataPill: "AI Innovation Ecosystem · Singapore",
  },
  philosophy: {
    sectionLabel: "02 — PHILOSOPHY",
    lines: [
      "Artificial intelligence is no longer merely a feature or a tool.",
      "It is the underlying infrastructure of modern business and culture.",
    ],
    attribution: "— Charlie Tech Holdings",
  },
  ecosystem: {
    sectionLabel: "03 — THE ECOSYSTEM",
    heading: "Specialised entities, one architecture.",
    intro:
      "We move beyond generic AI implementation to architect purpose-built, industry-defining intelligence ecosystems — combining deep domain expertise with sovereign compute models and generative synthesis.",
    divisions: [
      {
        tag: "01",
        title: "Charlie Legal",
        focus: "Vertical Domain Intelligence",
        capability:
          "Contract synthesis, regulatory risk modeling, and zero-trust document intelligence.",
      },
      {
        tag: "02",
        title: "Charlie Compute & Tokenized Assets",
        focus: "Enterprise AI Infrastructure",
        capability:
          "Bespoke AI token sales for MNCs, compute allocation hedging, and decentralised asset governance.",
      },
      {
        tag: "03",
        title: "Charlie AI Advisory",
        focus: "Enterprise AI Transformation",
        capability:
          "Board-level AI strategy and deployment, engaged on fees or shared upside — upside partnerships reserved for companies above US$50M revenue.",
      },
    ],
  },
  operate: {
    sectionLabel: "04 — HOW WE OPERATE",
    heading: "How we operate",
    points: [
      {
        title: "Specialization over Generalization",
        body: "We build targeted vertical solutions that solve deep industry challenges rather than shallow broad-market tools.",
      },
      {
        title: "Infrastructure-First Approach",
        body: "From compute reservation tokens to enterprise security protocols, we focus on scalable, secure execution.",
      },
      {
        title: "Skin in the Game",
        body: "Our advisory works on aligned incentives — straight fees, or shared upside where we succeed only when our clients do.",
      },
    ],
    metricsHeading: "Enterprise impact",
    metrics: [
      {
        title: "Sub-second Precision",
        body: "High-stakes compliance and legal automation tailored for institutional security.",
      },
      {
        title: "Scalable Liquidity",
        body: "Predictable tokenized compute allocation engines for multinational operations.",
      },
      {
        title: "Aligned Transformation",
        body: "AI advisory engagements structured for measurable enterprise outcomes, not billable hours.",
      },
    ],
  },
  entities: {
    sectionLabel: "05 — THE ENTITIES",
    heading: "The Ecosystem in detail",
    intro:
      "As an overarching innovation collective, Charlie Tech Holdings operates specialised entities across enterprise infrastructure, regulated legal tech, and executive AI advisory.",
    items: [
      {
        name: "Charlie Legal",
        domain: "charlie-legal.com",
        body: "Private legal intelligence for corporate counsel, global law firms, and multi-jurisdictional enterprises — contract synthesis, real-time regulatory mapping, and document intelligence under zero-trust security.",
      },
      {
        name: "Charlie Compute & Tokenized Assets",
        body: "Charlie Enterprise Compute provides multinationals with structured, tokenized access to enterprise-grade AI resources — bespoke token sale frameworks, long-term compute cost hedging, tokenized API allocations, and decentralised intelligence networks with institutional governance and transparent unit economics.",
      },
      {
        name: "Charlie AI Advisory",
        body: "Hands-on AI transformation for boards and leadership teams — strategy, vendor and model selection, deployment, and governance. We work under two models: a classic fee-based engagement, or an upside-sharing partnership where our compensation is tied to the value AI creates in your business. Upside-sharing is reserved for companies above US$50 million in annual revenue.",
      },
    ],
  },
  contact: {
    sectionLabel: "06 — PARTNERSHIPS",
    heading: "Let's build the future of intelligence together.",
    body: "Whether you are seeking custom enterprise token structures, vertical legaltech deployment, or board-level AI advisory, Charlie Tech Holdings is your strategic partner in AI innovation.",
    cta: "Make an Enquiry",
    emailLabel: "Inquiries",
    email: EMAIL,
    addressLabel: "Office",
    address: ADDRESS,
    wechatLabel: "WeChat",
    wechatHint: "Scan to connect",
  },
  footer: {
    tagline: "Architecting next-generation AI ecosystems.",
    rights: "Charlie Tech Holdings · Singapore",
  },
};

const zh: SiteContent = {
  brand: "查理科技控股",
  toggleLabel: "EN",
  intro: {
    eyebrow: "查理科技控股",
    headline: "汇聚的智能。",
    subhead:
      "一个全球人工智能创新集合体——融合法律科技智能、企业级通证化算力与董事会级 AI 咨询。",
    microcopy: "向下滚动进入",
  },
  hero: {
    sectionLabel: "01 — 集合体",
    headline: "构建新一代智能的架构",
    sub: "查理科技控股在法律合规、企业级通证化基础设施与高管层 AI 咨询领域，统筹推进垂直化的人工智能创新。",
    ctaPrimary: "探索我们的生态",
    ctaSecondary: "与我们合作",
    metadataPill: "人工智能创新生态 · 新加坡",
  },
  philosophy: {
    sectionLabel: "02 — 理念",
    lines: [
      "人工智能不再只是一项功能或一件工具。",
      "它已成为现代商业与文化的底层基础设施。",
    ],
    attribution: "— 查理科技控股",
  },
  ecosystem: {
    sectionLabel: "03 — 生态体系",
    heading: "专精的实体，统一的架构。",
    intro:
      "我们超越通用型人工智能落地，专注于打造目标明确、定义行业的智能生态——将深厚的领域专长与主权算力模型和生成式合成相结合。",
    divisions: [
      {
        tag: "01",
        title: "查理法律",
        focus: "垂直领域智能",
        capability: "合同合成、监管风险建模与零信任文档智能。",
      },
      {
        tag: "02",
        title: "查理算力与通证资产",
        focus: "企业级人工智能基础设施",
        capability: "面向跨国企业的定制化 AI 通证发售、算力配置对冲，以及去中心化资产治理。",
      },
      {
        tag: "03",
        title: "查理 AI 咨询",
        focus: "企业 AI 转型",
        capability:
          "董事会级 AI 战略与落地，采用固定费用或收益共享两种合作模式——收益共享仅面向年营收逾五千万美元的企业。",
      },
    ],
  },
  operate: {
    sectionLabel: "04 — 运作方式",
    heading: "我们的运作方式",
    points: [
      {
        title: "专精而非泛化",
        body: "我们打造聚焦垂直的解决方案，攻克行业深层挑战，而非浅层的大众化工具。",
      },
      {
        title: "基础设施优先",
        body: "从算力预留通证到企业安全协议，我们专注于可扩展且安全的执行。",
      },
      {
        title: "利益共担",
        body: "我们的咨询业务以激励一致为原则——或收取固定费用，或共享收益：客户成功，我们才成功。",
      },
    ],
    metricsHeading: "企业影响力",
    metrics: [
      { title: "亚秒级精度", body: "为机构级安全量身打造的高风险合规与法律自动化。" },
      { title: "可扩展的流动性", body: "面向跨国运营的可预测通证化算力配置引擎。" },
      { title: "成果导向的转型", body: "AI 咨询以可衡量的企业成果为目标，而非以计费工时为导向。" },
    ],
  },
  entities: {
    sectionLabel: "05 — 旗下实体",
    heading: "生态体系详解",
    intro:
      "作为一个统领性的创新集合体，查理科技控股在企业基础设施、受监管的法律科技与高管层 AI 咨询领域，运营多个专业实体。",
    items: [
      {
        name: "查理法律",
        domain: "charlie-legal.com",
        body: "服务企业法务、全球律所与跨法域企业的私有法律智能——零信任安全下的合同合成、实时监管映射与文档智能。",
      },
      {
        name: "查理算力与通证资产",
        body: "查理企业算力为跨国企业提供结构化、通证化的企业级人工智能资源访问——定制化通证发售框架、长期算力成本对冲、通证化 API 额度，以及具备机构治理与透明单位经济的去中心化智能网络。",
      },
      {
        name: "查理 AI 咨询",
        body: "为董事会与管理层提供实战型 AI 转型服务——战略规划、供应商与模型选型、部署落地及治理。我们提供两种合作模式：传统的固定费用制，或收益共享合伙制——报酬与 AI 为企业创造的价值直接挂钩。收益共享模式仅面向年营收超过五千万美元的企业。",
      },
    ],
  },
  contact: {
    sectionLabel: "06 — 合作",
    heading: "携手共建智能的未来。",
    body: "无论您需要定制化的企业通证架构、垂直法律科技部署，抑或董事会级 AI 咨询，查理科技控股都是您在人工智能创新之路上的战略伙伴。",
    cta: "立即咨询",
    emailLabel: "咨询",
    email: EMAIL,
    addressLabel: "办公地址",
    address: ADDRESS,
    wechatLabel: "微信",
    wechatHint: "扫码添加",
  },
  footer: { tagline: "构建新一代人工智能生态。", rights: "查理科技控股 · 新加坡" },
};

export const CONTENT: Record<Lang, SiteContent> = { en, zh };
