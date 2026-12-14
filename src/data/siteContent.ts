/**
 * Single source of truth for all copy, in English and Simplified Chinese.
 * Copy follows Corporate Identity Edition 03 (Nov 2026):
 * clear, helpful, warm, quietly confident. Short sentences. No theatre.
 */

export type Lang = "en" | "zh";

export interface Project {
  no: string;
  name: string;
  tag: string;
  body: string;
  href?: string;
  linkLabel?: string;
  status?: string;
  img?: string;
  imgAlt?: string;
}
export interface Labelled {
  title: string;
  body: string;
}

export interface SiteContent {
  brand: { word: string; descriptor: string };
  toggleLabel: string;
  nav: { what: string; standard: string; projects: string; work: string; team: string; contact: string };
  statements: { plain: string; orange: string }[];
  team: {
    label: string;
    heading: string;
    intro: string;
    members: { name: string; role: string; bio?: string; linkedin?: string }[];
    linkedinLabel: string;
  };
  hero: {
    label: string;
    headline: string;
    sub: string;
    meta: string;
  };
  marquee: string[];
  what: {
    label: string;
    heading: string;
    intro: string;
    columns: Labelled[];
    modelsLabel: string;
    modelsHeading: string;
    models: Labelled[];
    modelsNote: string;
  };
  standard: {
    label: string;
    heading: string;
    panelLabel: string;
    panelHeading: string;
    panelSub: string;
    thresholds: { value: string; caption: string }[];
    footnote: string;
    practice: Labelled[];
  };
  projects: {
    label: string;
    heading: string;
    intro: string;
    items: Project[];
    visit: string;
  };
  work: {
    label: string;
    heading: string;
    intro: string;
    clients: { name: string; sector: string; logo?: string }[];
  };
  contact: {
    label: string;
    heading: string;
    body: string;
    emailLabel: string;
    email: string;
    addressLabel: string;
    address: string;
  };
  footer: { line: string; rights: string };
}

const EMAIL = "nelson@charlie-holdings.ai";
const ADDRESS = "328 N Bridge Rd, #02-20 Raffles Hotel Arcade, Singapore 188719";

const en: SiteContent = {
  brand: { word: "CHARLIE", descriptor: "TECH HOLDINGS" },
  toggleLabel: "中文",
  nav: {
    what: "What we do",
    standard: "The standard",
    projects: "Projects",
    work: "Work",
    team: "Team",
    contact: "Contact",
  },
  statements: [
    { plain: "Technology should fit the work — ", orange: "not the other way around." },
    { plain: "Better decisions. Faster delivery. ", orange: "Lower cost." },
  ],
  team: {
    label: "The team",
    heading: "Operators, not observers.",
    intro:
      "A small team, deliberately. Sector knowledge in the room, applied intelligence in the work.",
    members: [
      {
        name: "Nelson Lee",
        role: "Founder",
        bio: "Three decades building brands, events and technology across Asia — co-founder of UltraLuxe Singapore and The Advocators & Co, with an active legal and business development practice across APAC.",
        linkedin: "https://www.linkedin.com/in/nelson-lee-04457625/",
      },
      {
        name: "Kong",
        role: "COO",
        bio: "Runs the group's operations — partnerships, programmes and the day-to-day discipline of taking AI from decision to production across the ventures.",
        linkedin: "https://www.linkedin.com/in/kongaik/",
      },
      {
        name: "Xiaoyin Shen",
        role: "In-House Counsel",
        bio: "Practising advocate and solicitor in Singapore, and Managing Director of The Little Law Corporation. Counsel to the group and its ventures.",
      },
      {
        name: "Carol Goh",
        role: "Advisor",
        bio: "Chairman of Meiban Group, the S$600 million Singapore precision-manufacturing group whose growth she has led over 25 years — from S$20 million in turnover to a global contract manufacturer. Deep operating expertise across R&D, automation and Industry 4.0.",
        linkedin: "https://www.linkedin.com/in/carolgohsulin/",
      },
    ],
    linkedinLabel: "LinkedIn",
  },
  hero: {
    label: "01 / The idea",
    headline: "Build Dreams Today. Stronger Future Tomorrow.",
    sub: "Charlie Tech Holdings is the AI transformation and products group for industry leaders. We combine sector knowledge with applied intelligence, so the technology fits the work rather than the other way around.",
    meta: "Singapore / Est. 2026 / Industry expertise. Applied intelligence.",
  },
  marquee: [
    "AI transformation",
    "Industry products",
    "Charlie Legal",
    "Humanoids",
    "GEO",
    "Vigilari",
    "Diageo",
    "Meiban",
    "L'Oréal",
    "Gusto Collective",
    "Singapore",
  ],
  what: {
    label: "02 / What we do",
    heading: "One group. Two ways to create value.",
    intro:
      "AI transformation for established businesses, and industry-specific products built with operating partners.",
    columns: [
      {
        title: "AI transformation",
        body: "Advisory and delivery for established businesses. We work with leadership to decide where AI belongs in the business, then build and run it — strategy, vendor and model selection, deployment and governance.",
      },
      {
        title: "Industry products",
        body: "Products built with operating partners who lead their category. Their sector knowledge, our applied intelligence — launched as businesses in their own right.",
      },
    ],
    modelsLabel: "How we engage",
    modelsHeading: "Two models. One alignment.",
    models: [
      {
        title: "Fee-based",
        body: "A classic engagement. Clear scope, clear fees, clear outcomes.",
      },
      {
        title: "Upside sharing",
        body: "Our compensation is tied to the value AI creates in your business. We succeed only when you do.",
      },
    ],
    modelsNote:
      "Upside sharing is reserved for partners who meet the partnership standard below.",
  },
  standard: {
    label: "03 / The standard",
    heading: "We choose partners carefully.",
    panelLabel: "The partnership standard",
    panelHeading: "Leaders in their category.",
    panelSub: "Plus at least one financial threshold:",
    thresholds: [
      { value: "US$1M+", caption: "Net profit" },
      { value: "US$20M+", caption: "Annual revenue" },
    ],
    footnote:
      "Either threshold qualifies, provided category leadership is also evidenced. Revenue means gross revenue. Financial-year, currency and accounting definitions are confirmed during diligence.",
    practice: [
      {
        title: "Leadership first",
        body: "Evidence category leadership before assessing financial fit.",
      },
      {
        title: "A clear basis",
        body: "Confirm the reporting period, currency and accounting definitions.",
      },
      {
        title: "Discretion always",
        body: "Use partner names and business information only with permission.",
      },
    ],
  },
  projects: {
    label: "04 / Projects",
    heading: "Built as businesses, not demos.",
    intro:
      "Each project carries its own identity, audience and economics. The group carries the standard.",
    items: [
      {
        no: "01",
        name: "Charlie Legal",
        tag: "Legal intelligence",
        body: "Legal intelligence for lawyers, businesses and individuals — research, drafting and analysis with a marketplace of counsel. A distinct product identity with its own audience and palette.",
        href: "https://charlie-legal.com/",
        linkLabel: "charlie-legal.com",
        status: "Live",
      },
      {
        no: "02",
        name: "Humanoids",
        tag: "Embodied AI",
        body: "Humanoid robotics for industrial and service work, deployed with operating partners — where applied intelligence meets the physical workforce.",
        status: "In development",
      },
      {
        no: "03",
        name: "GEO",
        tag: "Generative engine optimisation",
        body: "Visibility for brands inside AI answers. When customers ask assistants instead of search engines, GEO is how a business gets found, cited and recommended.",
        status: "In development",
      },
      {
        no: "04",
        name: "Vigilari",
        tag: "Cybersecurity against AI attacks",
        body: "Agent security and assurance from Singapore. Vigilari makes enterprise AI agents observable, testable and accountable — before they touch customers, money or critical systems.",
        href: "https://vigilari.io/",
        linkLabel: "vigilari.io",
        status: "Live",
      },
    ],
    visit: "Visit",
  },
  work: {
    label: "05 / Work",
    heading: "In the room with leaders.",
    intro:
      "A selection of businesses the group has worked with across transformation, advisory and delivery.",
    clients: [
      { name: "Diageo", sector: "Spirits & beverages", logo: "/img/logos/diageo.svg" },
      { name: "Meiban", sector: "Precision manufacturing" },
      { name: "L'Oréal", sector: "Beauty & personal care", logo: "/img/logos/loreal.svg" },
      { name: "Gusto Collective", sector: "Brand technology" },
    ],
  },
  contact: {
    label: "06 / Contact",
    heading: "Talk to us.",
    body: "If you lead your category and are weighing what AI should do for your business, we would like to hear from you.",
    emailLabel: "Email",
    email: EMAIL,
    addressLabel: "Office",
    address: ADDRESS,
  },
  footer: {
    line: "Simple. Human. Memorable. Universal.",
    rights: "Charlie Tech Holdings / Singapore",
  },
};

const zh: SiteContent = {
  brand: { word: "CHARLIE", descriptor: "TECH HOLDINGS" },
  toggleLabel: "EN",
  nav: {
    what: "业务",
    standard: "合作标准",
    projects: "项目",
    work: "客户",
    team: "团队",
    contact: "联系",
  },
  statements: [
    { plain: "技术应当适应业务——", orange: "而不是反过来。" },
    { plain: "更好的决策。更快的交付。", orange: "更低的成本。" },
  ],
  team: {
    label: "团队",
    heading: "实干者，而非旁观者。",
    intro: "刻意保持精干的团队。行业知识在场，应用智能在手。",
    members: [
      {
        name: "Nelson Lee",
        role: "创始人",
        bio: "三十年深耕亚洲品牌、活动与科技领域——UltraLuxe Singapore 与 The Advocators & Co 联合创始人，并在亚太地区从事法律与业务拓展工作。",
        linkedin: "https://www.linkedin.com/in/nelson-lee-04457625/",
      },
      {
        name: "Kong",
        role: "首席运营官",
        bio: "统筹集团运营——合作伙伴、项目推进，以及 AI 从决策到落地的日常执行，贯穿旗下各业务。",
        linkedin: "https://www.linkedin.com/in/kongaik/",
      },
      {
        name: "Xiaoyin Shen",
        role: "内部法律顾问",
        bio: "新加坡执业律师，The Little Law Corporation 董事总经理。为集团及旗下业务提供法律顾问服务。",
      },
      {
        name: "Carol Goh",
        role: "顾问",
        bio: "Meiban 集团主席。二十五年间带领这家新加坡精密制造集团从两千万新元营收成长为六亿新元的全球合约制造商，深谙研发、自动化与工业 4.0。",
        linkedin: "https://www.linkedin.com/in/carolgohsulin/",
      },
    ],
    linkedinLabel: "LinkedIn",
  },
  hero: {
    label: "01 / 理念",
    headline: "今日筑梦。明日更强。",
    sub: "查理科技控股是服务行业领导者的 AI 转型与产品集团。我们将行业知识与应用智能相结合——让技术适应业务，而不是让业务迁就技术。",
    meta: "新加坡 / 成立于 2026 / 行业专长 · 应用智能",
  },
  marquee: [
    "AI 转型",
    "行业产品",
    "Charlie Legal",
    "Humanoids",
    "GEO",
    "Vigilari",
    "Diageo",
    "Meiban",
    "L'Oréal",
    "Gusto Collective",
    "新加坡",
  ],
  what: {
    label: "02 / 业务",
    heading: "一个集团，两种创造价值的方式。",
    intro: "为成熟企业提供 AI 转型，并与运营伙伴共建行业专属产品。",
    columns: [
      {
        title: "AI 转型",
        body: "面向成熟企业的咨询与交付。我们与管理层一起判断 AI 在业务中的位置，然后负责建设与运营——战略、供应商与模型选型、部署与治理。",
      },
      {
        title: "行业产品",
        body: "与各自领域的领导者共建产品。他们的行业知识，加上我们的应用智能——以独立业务的形态推向市场。",
      },
    ],
    modelsLabel: "合作方式",
    modelsHeading: "两种模式，同一种利益一致。",
    models: [
      { title: "固定费用", body: "经典合作模式。清晰的范围、清晰的费用、清晰的成果。" },
      {
        title: "收益共享",
        body: "我们的报酬与 AI 为您的业务创造的价值挂钩。您成功，我们才成功。",
      },
    ],
    modelsNote: "收益共享模式仅面向符合下方合作标准的伙伴。",
  },
  standard: {
    label: "03 / 合作标准",
    heading: "我们审慎选择伙伴。",
    panelLabel: "合作标准",
    panelHeading: "行业领导者。",
    panelSub: "并至少满足以下一项财务门槛：",
    thresholds: [
      { value: "US$1M+", caption: "净利润" },
      { value: "US$20M+", caption: "年营收" },
    ],
    footnote:
      "满足任一门槛即可，但须同时证明其行业领导地位。营收指总营收。财年、币种及会计口径在尽调中确认。",
    practice: [
      { title: "领导力优先", body: "先验证行业领导地位，再评估财务匹配。" },
      { title: "口径清晰", body: "确认报告期间、币种与会计口径。" },
      { title: "始终守密", body: "未经许可，不使用伙伴名称与业务信息。" },
    ],
  },
  projects: {
    label: "04 / 项目",
    heading: "以业务标准打造，而非演示。",
    intro: "每个项目都有独立的品牌、受众与商业模式。集团承载统一的标准。",
    items: [
      {
        no: "01",
        name: "Charlie Legal",
        tag: "法律智能",
        body: "面向律师、企业与个人的法律智能——研究、起草与分析，并配有律师匹配平台。拥有独立的产品识别、受众与视觉体系。",
        href: "https://charlie-legal.com/",
        linkLabel: "charlie-legal.com",
        status: "已上线",
      },
      {
        no: "02",
        name: "Humanoids",
        tag: "具身智能",
        body: "面向工业与服务场景的人形机器人，与运营伙伴共同部署——应用智能走进实体劳动力。",
        status: "开发中",
      },
      {
        no: "03",
        name: "GEO",
        tag: "生成引擎优化",
        body: "让品牌出现在 AI 的回答里。当客户向 AI 助手而非搜索引擎提问时，GEO 决定企业能否被找到、被引用、被推荐。",
        status: "开发中",
      },
      {
        no: "04",
        name: "Vigilari",
        tag: "抵御 AI 攻击的网络安全",
        body: "来自新加坡的智能体安全与保障。Vigilari 让企业 AI 智能体可观测、可测试、可问责——在它们接触客户、资金或关键系统之前。",
        href: "https://vigilari.io/",
        linkLabel: "vigilari.io",
        status: "已上线",
      },
    ],
    visit: "访问",
  },
  work: {
    label: "05 / 客户",
    heading: "与领导者同席。",
    intro: "集团在转型、咨询与交付中合作过的部分企业。",
    clients: [
      { name: "Diageo", sector: "烈酒与饮品", logo: "/img/logos/diageo.svg" },
      { name: "Meiban", sector: "精密制造" },
      { name: "L'Oréal", sector: "美妆与个人护理", logo: "/img/logos/loreal.svg" },
      { name: "Gusto Collective", sector: "品牌科技" },
    ],
  },
  contact: {
    label: "06 / 联系",
    heading: "与我们对话。",
    body: "如果您是行业中的领导者，正在思考 AI 能为业务带来什么，欢迎与我们联系。",
    emailLabel: "邮箱",
    email: EMAIL,
    addressLabel: "办公地址",
    address: ADDRESS,
  },
  footer: {
    line: "简单。人本。难忘。普适。",
    rights: "查理科技控股 / 新加坡",
  },
};

export const CONTENT: Record<Lang, SiteContent> = { en, zh };
