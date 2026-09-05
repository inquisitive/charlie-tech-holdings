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
      "A global AI innovation collective — uniting legaltech intelligence, enterprise tokenized compute, and generative media production.",
    microcopy: "Scroll to enter",
  },
  hero: {
    sectionLabel: "01 — THE COLLECTIVE",
    headline: "Engineering the Architecture of Next-Generation Intelligence",
    sub: "Charlie Tech Holdings orchestrates vertical AI innovation across legal compliance, enterprise tokenized infrastructure, and generative media synthesis.",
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
          "Precision contract synthesis, regulatory risk modeling, and zero-trust private document intelligence.",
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
        title: "Charlie Media & Studios",
        focus: "Generative Media Synthesis",
        capability:
          "AI-native micro-drama film production, automated script synthesis, and rapid cinematic content engines.",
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
        title: "Creative & Computational Convergence",
        body: "We treat narrative creation with computational rigor, and complex workflows with algorithmic simplicity.",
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
        title: "Next-Gen Storytelling",
        body: "Hyper-efficient micro-drama production cycles delivering cinematic velocity.",
      },
    ],
  },
  entities: {
    sectionLabel: "05 — THE ENTITIES",
    heading: "The Ecosystem in detail",
    intro:
      "As an overarching innovation collective, Charlie Tech Holdings operates specialised entities across enterprise infrastructure, regulated legal tech, and digital entertainment.",
    items: [
      {
        name: "Charlie Legal",
        domain: "charlie-legal.com",
        body: "Operating at the highest standard of institutional compliance, Charlie Legal transforms high-stakes legal operations into structured, automated workflows for corporate counsel, global law firms, and multi-jurisdictional enterprises — precision contract synthesis, real-time regulatory mapping, and private document intelligence under strict zero-trust security.",
      },
      {
        name: "Charlie Compute & Tokenized Assets",
        body: "Charlie Enterprise Compute provides multinationals with structured, tokenized access to enterprise-grade AI resources — bespoke token sale frameworks, long-term compute cost hedging, tokenized API allocations, and decentralised intelligence networks with institutional governance and transparent unit economics.",
      },
      {
        name: "Charlie Media & Studios",
        body: "Redefining narrative visual entertainment through AI-native storytelling, Charlie Studios fuses generative visual algorithms, automated screenplay synthesis, and high-engagement micro-drama filmmaking — empowering global platforms and brands to produce cinematic short-form entertainment with unprecedented speed and cost efficiency.",
      },
    ],
  },
  contact: {
    sectionLabel: "06 — PARTNERSHIPS",
    heading: "Let's build the future of intelligence together.",
    body: "Whether you are seeking custom enterprise token structures, vertical legaltech deployment, or next-generation media production, Charlie Tech Holdings is your strategic partner in AI innovation.",
    cta: "Make an Enquiry",
    emailLabel: "Inquiries",
    email: EMAIL,
    addressLabel: "Office",
    address: ADDRESS,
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
      "一个全球人工智能创新集合体——融合法律科技智能、企业级通证化算力与生成式媒体制作。",
    microcopy: "向下滚动进入",
  },
  hero: {
    sectionLabel: "01 — 集合体",
    headline: "构建新一代智能的架构",
    sub: "查理科技控股在法律合规、企业级通证化基础设施与生成式媒体合成领域，统筹推进垂直化的人工智能创新。",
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
        capability: "精准合同合成、监管风险建模，以及零信任私有文档智能。",
      },
      {
        tag: "02",
        title: "查理算力与通证资产",
        focus: "企业级人工智能基础设施",
        capability: "面向跨国企业的定制化 AI 通证发售、算力配置对冲，以及去中心化资产治理。",
      },
      {
        tag: "03",
        title: "查理媒体与工作室",
        focus: "生成式媒体合成",
        capability: "AI 原生短剧影片制作、自动化剧本合成，以及高速影像内容引擎。",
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
        title: "创意与算力融合",
        body: "我们以计算的严谨对待叙事创作，以算法的简洁驾驭复杂流程。",
      },
    ],
    metricsHeading: "企业影响力",
    metrics: [
      { title: "亚秒级精度", body: "为机构级安全量身打造的高风险合规与法律自动化。" },
      { title: "可扩展的流动性", body: "面向跨国运营的可预测通证化算力配置引擎。" },
      { title: "新一代叙事", body: "极致高效的短剧制作周期，带来影院级的产出速度。" },
    ],
  },
  entities: {
    sectionLabel: "05 — 旗下实体",
    heading: "生态体系详解",
    intro:
      "作为一个统领性的创新集合体，查理科技控股在企业基础设施、受监管的法律科技与数字娱乐领域，运营多个专业实体。",
    items: [
      {
        name: "查理法律",
        domain: "charlie-legal.com",
        body: "以最高的机构合规标准运作，查理法律将高风险的法律事务转化为结构化、自动化的工作流，服务于企业法务、全球律所与跨法域企业——在严格的零信任安全下，提供精准合同合成、实时监管映射与私有文档智能。",
      },
      {
        name: "查理算力与通证资产",
        body: "查理企业算力为跨国企业提供结构化、通证化的企业级人工智能资源访问——定制化通证发售框架、长期算力成本对冲、通证化 API 额度，以及具备机构治理与透明单位经济的去中心化智能网络。",
      },
      {
        name: "查理媒体与工作室",
        body: "以 AI 原生叙事重新定义视觉娱乐，查理工作室融合生成式视觉算法、自动化剧本合成与高互动短剧制作——助力全球平台与品牌，以前所未有的速度与成本效率产出影院级短片娱乐。",
      },
    ],
  },
  contact: {
    sectionLabel: "06 — 合作",
    heading: "携手共建智能的未来。",
    body: "无论您需要定制化的企业通证架构、垂直法律科技部署，抑或新一代媒体制作，查理科技控股都是您在人工智能创新之路上的战略伙伴。",
    cta: "立即咨询",
    emailLabel: "咨询",
    email: EMAIL,
    addressLabel: "办公地址",
    address: ADDRESS,
  },
  footer: { tagline: "构建新一代人工智能生态。", rights: "查理科技控股 · 新加坡" },
};

export const CONTENT: Record<Lang, SiteContent> = { en, zh };
