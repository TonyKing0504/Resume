import type { Job, Project, SkillMetric } from '../types';

export type Language = 'en' | 'zh';

export interface ToolStackEntry {
  label: string;
  stack: string;
}

export interface AboutCard {
  title: string;
  description: string;
}

export interface TranslationContent {
  nav: {
    about: string;
    projects: string;
    experience: string;
    skills: string;
    downloadResume: string;
    backToTop: string;
    mainMenu: string;
  };
  hero: {
    name: string;
    eyebrow: string;
    description: string;
    chips: string[];
    downloadResume: string;
    viewProjects: string;
    linkedin: string;
    github: string;
    blog: string;
  };
  about: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    paragraph1: {
      prefix: string;
      strong1: string;
      middle: string;
      strong2: string;
      suffix: string;
    };
    paragraph2: string;
    cards: AboutCard[];
  };
  projects: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasisPrefix: string;
    headlineEmphasis: string;
    headlineSuffix: string;
    description: string;
    visitLabel: string;
    list: Project[];
  };
  experience: {
    eyebrow: string;
    headline: string;
    description: string;
    list: Job[];
  };
  skills: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    description: string;
    coreCompetencies: string;
    toolStack: string;
    languages: string;
    skillList: SkillMetric[];
    toolStackList: ToolStackEntry[];
    languageList: string[];
  };
  contact: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    headlineSuffix: string;
    description: string;
    emailCta: string;
    downloadResume: string;
    location: string;
    linkedinLabel: string;
    githubLabel: string;
    blogLabel: string;
    copyrightSuffix: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
    jobTitle: string;
    ogTitle: string;
    ogDescription: string;
  };
  toggle: {
    ariaLabel: string;
    en: string;
    zh: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      downloadResume: 'Download Resume',
      backToTop: 'Back to top',
      mainMenu: 'Main menu',
    },
    hero: {
      name: 'Tao (Tony) Jin',
      eyebrow: 'AI Product Manager · Conversational search · Content agents · 0→1 projects',
      description:
        'I work on AI products: reading real conversations to find where they fail, turning the failures into rules and evaluation sets, and testing the fix. Two AI PM internships, plus two products I am building myself.',
      chips: ["Cornell M.Eng '26", 'UBC Mathematics', 'KAYAK · ZooWork'],
      downloadResume: 'Download Resume',
      viewProjects: 'View Projects',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      blog: 'Blog',
    },
    about: {
      eyebrow: 'About',
      headlineLead: 'Find out why the AI got it wrong,',
      headlineEmphasis: 'then fix the product.',
      paragraph1: {
        prefix: 'At KAYAK I worked on “Ask AI”, a conversational travel search feature, and hand-labeled ',
        strong1: '3,000+ real conversations',
        middle: ' to sort out why it misread people. At Serendipity One (ZooWork) I helped set the quality bar for a restaurant social media agent, starting from ',
        strong2: '2,000–3,000 Instagram posts and comments',
        suffix: '.',
      },
      paragraph2:
        'Education: Cornell University, M.Eng. in Systems Engineering (2025–2026), and the University of British Columbia, B.Sc. in Mathematics (2021–2025). Earlier internships in data analysis and finance are further down the page.',
      cards: [
        {
          title: 'Start from real logs',
          description:
            'I sorted 3,000+ production conversations into 6 error types, including missed conditions, confused intent, and failed multi-destination splits, and turned them into a fix list for engineering.',
        },
        {
          title: 'Define “good” before iterating',
          description:
            'For the restaurant agent, a fixed test set and scoring criteria (factual accuracy, selling-point relevance, not sounding like AI) made each version comparable with the last.',
        },
        {
          title: 'Cut what does not work',
          description:
            'My AI climbing coach could only say things like “push harder”. The video carries no information about the holds, so I dropped that direction and rebuilt the product around videos from real climbers.',
        },
      ],
    },
    projects: {
      eyebrow: 'Selected Projects',
      headlineLead: 'Products built 0→1,',
      headlineEmphasisPrefix: 'plus ',
      headlineEmphasis: 'data and engineering work',
      headlineSuffix: '.',
      description:
        'The first two are products I defined and am building on my own. The rest are earlier data, machine learning, and web projects.',
      visitLabel: 'Visit site',
      list: [
        {
          id: 'learning-agent',
          title: 'Personal Learning Agent',
          role: '0→1 solo project · Product definition, build, and iteration',
          period: 'Oct 2026 – Present',
          tech: ['Claude Artifact web app', 'LLM coach', 'Scheduled tasks', 'Notion / Calendar sync', 'Claude Code'],
          description:
            'Built for a self-study problem: goals are too big, steps are too vague, and it is hard to keep going. A web dashboard, an LLM coach, and daily scheduled tasks break a learning goal into cells on a knowledge map, schedule one step a day, and sync it to Notion and the calendar.',
          metrics: [
            'In the first 4 days it sent about 35 reminders and got 0 replies. I traced this to steps that were too big and vague, not too few reminders: split each cell into 5–10 minute steps, showed the position at all three levels (goal, cell, step), and turned off the frequent nudges. Completion went from 0 of 9 steps in the 8 days before the redesign to 26 of 27 in the 6 days after.',
            'Added interview scripts to the review loop: each section is marked “said it” or “missed it”, and missed ones return after 1, 3, 7, 14, and 30 days. When a fact is unclear, the agent looks for the original words in meeting transcripts and only uses sources that match word for word, so it cannot invent details.',
            'Managed AI coding agents with acceptance contracts and independent review: testable criteria come first, one agent builds, a separate context reviews, and every issue found goes back into the contract. 1,000+ acceptance criteria, 1,050 automated tests passing, and 46 versions of the web app so far.',
          ],
        },
        {
          id: 'bouldering-app',
          title: 'Climbing Beta Video App — iOS',
          role: '0→1 solo project · Preparing for closed beta',
          period: 'Mar 2026 – Present',
          tech: ['Swift', 'SwiftUI', 'Supabase', 'Video pose analysis', 'LLM (Qwen)', 'Claude Code / Codex'],
          description:
            'Started as an AI climbing coach and became a video-sharing app that answers one question: how do climbers built like me do this route?',
          metrics: [
            'Built a prototype combining video pose analysis, rule-based judgment, and LLM explanations. The bar was advice as specific as which foot goes where. Tested on about 10 of my own climbing videos, it only produced lines like “push harder”. The footage carries no information about the holds, which a new model or more data could not fix, so I cut that direction in October 2026.',
            'Reframed the product around solution videos (beta) from real climbers, sorted by similarity in height and reach, with slow motion, frame-by-frame, and A-B loop playback. Set 4 product rules after testing two similar apps, 磕磕 and KAYA Climb, and chose ≥70% beta-video coverage of the routes in a single area as the success metric for the first version.',
            'Froze the first-version scope (one gym, Apple sign-in, uploads, manual review), got filming and publishing permission from the first gym, and finished a demo-ready prototype and the production database.',
          ],
        },
        {
          id: 'olist-marketplace',
          title: 'Olist Marketplace Customer Retention & Fulfillment Analytics',
          role: 'SQL Analytics, BI Dashboard & Business Recommendations',
          tech: ['DuckDB SQL', 'CTEs', 'Window Functions', 'Tableau Dashboard'],
          description:
            'Analyzed Brazilian e-commerce marketplace data to connect customer retention, revenue concentration, fulfillment quality, seller/category risk, and satisfaction into an executive-ready action plan.',
          metrics: [
            'Built reusable order, customer, and item-level DuckDB marts from 99,441 orders, aggregating payments, items, and reviews to order grain before joining to prevent inflated revenue.',
            'Identified a 3.0% delivered-customer repeat rate and a BRL 7.98M high-value one-time buyer segment, translating cohort and segmentation analysis into CRM and second-purchase recommendations.',
            'Analyzed 96,478 delivered orders, finding an 8.1% late-delivery rate and materially weaker review scores for late orders, then built a recommendation scorecard for service recovery and seller operations.',
          ],
        },
        {
          id: 'proteomics-kaggle',
          title: 'Proteomics Metadata Extraction — Kaggle Competition',
          role: 'NLP Engineering & Analytical Deep-Dive',
          tech: ['Python', 'NLP', 'LLM', 'difflib', 'pandas'],
          description:
            'Built an NLP pipeline to extract structured SDRF metadata from scientific publications across a 71-field taxonomy and 15 test datasets.',
          metrics: [
            'Analyzed the scoring metric (difflib string similarity clustering, 0.80 threshold) to identify that value normalization — not extraction logic — was the primary score driver.',
            'Identified a 0.575 gap between validation (0.754) and test performance, root-caused to vocabulary overfitting on training data.',
            'Pivoted analysis from rule-based to LLM-based extraction after benchmarking the ceiling of each approach.',
          ],
        },
        {
          id: 'diabetes-readmission',
          title: 'Diabetes Hospital Readmission Risk Modeling',
          role: 'Machine Learning & Clinical Risk Modeling',
          period: 'Sep. 2025 – Present',
          tech: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'SHAP'],
          description:
            'Built a leakage-safe clinical risk modeling pipeline for 30-day diabetes readmission prediction using hospital encounter, diagnosis, medication, and utilization data across a large multi-site U.S. cohort.',
          metrics: [
            'Engineered a 160-feature dataset from 101,766 hospital encounters across 130 U.S. hospitals for 71,518 unique patients, using patient-level 70/10/20 train-calibrate-test splitting to prevent data leakage.',
            'Benchmarked logistic regression, random forest, gradient boosting, and XGBoost for 30-day readmission prediction, with best held-out performance reaching AUROC 0.668 and AUPRC 0.230.',
            'Applied isotonic recalibration to reduce XGBoost Expected Calibration Error from 0.342 to 0.004, implemented split conformal prediction with 90.1% empirical coverage, and ran SHAP interpretability plus subgroup fairness audits.',
          ],
        },
        {
          id: 'food-delivery',
          title: 'Dual-Portal Food Delivery System',
          role: 'Full Stack Engineer & DB Architect',
          tech: ['Oracle SQL', 'Node.js', 'HTML/CSS', 'Database Normalization'],
          description:
            'Designed a robust relational database and dual-portal web app to manage real-time food delivery operations.',
          metrics: [
            'Ensured 100% data integrity via 3NF normalization',
            'Real-time synchronization between UI and Backend',
          ],
        },
        {
          id: 'time-series',
          title: 'Time Series Modeling (Canada Labor)',
          role: 'Data Analyst',
          tech: ['R', 'SARIMA', 'Holt-Winters', 'Statistical Inference'],
          description:
            'Developed predictive models for Canadian working hours to assist in labor resource allocation.',
          metrics: [
            'Optimized AIC parameters for high-accuracy forecasting',
            'Visualized 95% prediction intervals for stakeholders',
          ],
        },
        {
          id: 'photo-site',
          title: 'DUNDUN — Photography Site',
          role: 'Solo Developer · Astro, Cloudflare edge',
          period: '2026',
          tech: ['Astro', 'TypeScript', 'Cloudflare Pages', 'Cloudflare R2', 'sharp', 'Edge Functions'],
          description:
            'A live photography site built on a static Astro front end with Cloudflare R2 object storage and Pages Functions at the edge. Public albums stream straight from CDN; private albums are password-gated and served through short-lived signed URLs, so unlisted work is never publicly addressable.',
          metrics: [
            'Live at dundun-photo.com, serving 130+ photos across four albums for roughly $2–5 a month in storage and egress.',
            'A sharp-based sync pipeline generates thumbnails and 2560px display renditions, reads EXIF, and uploads to R2 — cutting one 33 MB frame to 716 KB and keeping full-resolution originals off the public site.',
            'Private-album auth runs at the edge: password → HMAC session cookie → short-lived presigned R2 URL, verified end to end with an 8-case request suite.',
            'Custom scatter gallery with an infinite wrap-around canvas, plus per-album maps that plot where each photo was taken across Iceland, Japan, and Canada.',
          ],
          link: 'https://dundun-photo.com',
        },
      ],
    },
    experience: {
      eyebrow: 'Experience',
      headline: 'AI product work, with a data background.',
      description:
        'Two AI product manager internships in 2026, after earlier data and finance internships in Toronto and Shanghai.',
      list: [
        {
          id: 'kayak',
          company: 'KAYAK',
          role: 'AI Product Manager Intern',
          location: 'United States',
          period: 'May 2026 – Sep 2026',
          achievements: [
            'Supported multi-turn intent understanding and interaction design for “Ask AI”, a conversational travel search feature, using error analysis of 3,000+ real logs and draft rules to help the team cut unnecessary follow-up questions and improve search conversion.',
            'Worked on the core search flow: designed the mapping from natural language to structured back-end query parameters, so a vague request like “find me an island for 8,000” becomes search conditions the system can run.',
            'Independently labeled and analyzed 3,000+ production conversations, identified 6 typical error types (including missed conditions, confused intent, and failed multi-destination splits), and produced a fix list engineering could act on.',
            'Drafted 2 conversation rules for the repeated-question problem: ask only once about a missing condition, and lock a condition once the user confirms it. Reviewed them with engineering and moved the interaction toward “confirm, then search”.',
            'Helped the team run an online A/B test and align engineering and data on what counts as one conversation. In the experiment data, the new-rule group had an 18% relative increase in condition completion and a 25% relative drop in repeated questions.',
          ],
        },
        {
          id: 'serendipity-one',
          company: 'Serendipity One Inc. (ZooWork)',
          role: 'AI Product Manager Intern',
          location: 'United States',
          period: 'Jan 2026 – May 2026',
          achievements: [
            'Helped set content quality standards and improve evaluation for a social media content agent for North American restaurants, through merchant research, competitor content analysis, and multi-round test-set scoring.',
            'Joined interviews with restaurant owners and wrote up the notes, then turned shared needs (restaurant type, core customers, main selling points) into a standard onboarding form that reduces repeated research for each new restaurant.',
            'Labeled and analyzed 2,000–3,000 public Instagram posts and comments from restaurant accounts, summarized high-engagement patterns in hooks, hashtags, and titles as a content quality standard, and sampled monthly to replace outdated patterns.',
            'Helped build a fixed test set and scored the agent’s copy round by round on factual accuracy, selling-point relevance, and not sounding like AI, giving prompt and rule changes a basis for comparison.',
            'Sorted failed test cases into main causes such as missing information, unclear rules, and AI hallucination, tracked defects across versions, and helped organize standard content modules to make generation more stable.',
          ],
        },
        {
          id: 'aifuku',
          company: 'Aifuku',
          role: 'Data Science Intern',
          location: 'Toronto, ON',
          period: 'Jan 2025 – May 2025',
          achievements: [
            'Kept Metabase operational reporting accurate by writing complex PostgreSQL validation queries across a 9-table production database, collaborating with the operations team to identify data anomalies and resolve data-quality issues.',
            'Automated ledger reconciliation by building a Mage ETL workflow that parsed bank and credit-card statement PDFs into structured JSON with an LLM (Gemini), reducing manual data entry and processing errors.',
            'Improved data reliability for reporting by performing root cause analysis across 5 linked operational entities, documenting schema and data-quality issues, and communicating fixes cross-functionally.',
          ],
        },
        {
          id: 'grow-investment',
          company: 'Grow Investment Group',
          role: 'Data Analyst Intern',
          location: 'Shanghai, China',
          period: 'May 2024 – Aug 2024',
          achievements: [
            "Developed an internal Python dashboard for the firm's convertible-bond product, turning multi-year daily performance data into KPI metrics, trend, and volatility charts shared by technical and non-technical colleagues.",
            'Completed 10+ institutional due diligence questionnaires (DDQs) of 30–50 questions each by writing clear, concise responses and cross-checking internal records, keeping client-facing documentation accurate and consistent.',
            'Conducted quantitative market research integrating macroeconomic indicators, interest rate trends, and sentiment data; collaborated with senior analysts to deliver analytical reports supporting institutional investment decisions.',
          ],
        },
        {
          id: 'sinolink',
          company: 'Sinolink Securities Co., Ltd.',
          role: 'Data Analyst Intern, Investment Banking',
          location: 'Shanghai, China',
          period: 'June 2023 – Aug 2023',
          achievements: [
            'Performed pre-IPO financial due diligence on a Shanghai main-board applicant (planned ~US$64M IPO): reviewed 10+ executives’ 3-year bank transaction records (200,000+ entries) against company ledgers, flagging dozens of large unexplained transactions.',
            'Calculated risk and performance metrics (Sharpe, Sortino, beta, volatility, correlation) and visualized trends against benchmarks in risk management reports for stakeholders.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      headlineLead: 'AI product skills, ',
      headlineEmphasis: 'backed by data',
      description: 'What I do on AI products, and the tools I do it with.',
      coreCompetencies: 'AI Product',
      toolStack: 'Tool Stack',
      languages: 'Languages',
      skillList: [
        { subject: 'Conversation intent', description: 'Mapping vague requests to structured search conditions (KAYAK).' },
        { subject: 'Error analysis', description: 'Labeling 3,000+ production conversations and sorting failures into 6 types (KAYAK).' },
        { subject: 'Evaluation sets', description: 'Fixed test sets and scoring criteria for generated content (ZooWork).' },
        { subject: 'A/B testing', description: 'Aligning metric definitions and following experiment results (KAYAK).' },
        { subject: 'Prompt & agent workflows', description: 'LLM coaching, scheduled tasks, and source checks (Learning Agent).' },
      ],
      toolStackList: [
        { label: 'Data', stack: 'SQL, Python, Excel, Tableau' },
        { label: 'AI coding agents', stack: 'Claude Code, Codex' },
        { label: 'Collaboration', stack: 'Notion' },
      ],
      languageList: ['Mandarin Chinese (Native)', 'English (Fluent)', 'Japanese (Basic)'],
    },
    contact: {
      eyebrow: 'Get in Touch',
      headlineLead: 'Building an AI product? ',
      headlineEmphasis: 'Let’s talk',
      headlineSuffix: '.',
      description:
        'I am looking for AI product manager roles. Email is the fastest way to reach me.',
      emailCta: 'Email me',
      downloadResume: 'Download Resume',
      location: 'Shanghai, China',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      blogLabel: 'Personal Blog',
      copyrightSuffix: 'Tao (Tony) Jin. Designed & built from scratch.',
    },
    seo: {
      title: 'Tao (Tony) Jin | AI Product Manager (Cornell M.Eng 2026)',
      description:
        'Portfolio of Tao (Tony) Jin (金韬), AI product manager. Conversational search at KAYAK, content agent evaluation at ZooWork, and two 0→1 products. Cornell M.Eng Systems Engineering, UBC Mathematics.',
      keywords:
        'AI Product Manager, Product Manager, Conversational AI, LLM Evaluation, Error Analysis, A/B Testing, Prompt Design, AI Agent, KAYAK, ZooWork, SQL, Python, Cornell M.Eng, UBC Mathematics, Shanghai',
      jobTitle: 'AI Product Manager',
      ogTitle: 'Tao (Tony) Jin | AI Product Manager',
      ogDescription:
        'Conversational search at KAYAK, content agent evaluation at ZooWork, and two 0→1 products. Cornell M.Eng 2026 · UBC Mathematics.',
    },
    toggle: {
      ariaLabel: 'Switch language',
      en: 'EN',
      zh: '中文',
    },
  },
  zh: {
    nav: {
      about: '关于我',
      projects: '项目',
      experience: '经历',
      skills: '技能',
      downloadResume: '下载简历',
      backToTop: '回到顶部',
      mainMenu: '主菜单',
    },
    hero: {
      name: '金韬',
      eyebrow: 'AI 产品经理 · 对话式搜索 · 内容 Agent · 0→1 个人项目',
      description:
        '我做 AI 产品：从真实对话里找出它错在哪，把错误整理成规则和评测集，再用实验验证改得对不对。两段 AI 产品经理实习，另有两个自己从 0 做起的产品。',
      chips: ['康奈尔 M.Eng 2026 届', 'UBC 数学本科', 'KAYAK · ZooWork'],
      downloadResume: '下载简历',
      viewProjects: '查看项目',
      linkedin: '领英',
      github: 'GitHub',
      blog: '博客',
    },
    about: {
      eyebrow: '关于我',
      headlineLead: '先弄清 AI 为什么答错，',
      headlineEmphasis: '再去改产品。',
      paragraph1: {
        prefix: '在 KAYAK，我参与对话式旅行搜索功能“Ask AI”的优化，人工标注了 ',
        strong1: '3,000+ 条线上真实对话',
        middle: '，归纳它听错用户的原因。在 Serendipity One（ZooWork），我参与制定餐饮社媒内容 Agent 的质量标准，为此逐条分析了 ',
        strong2: '2,000–3,000 条 Instagram 帖子与评论',
        suffix: '。',
      },
      paragraph2:
        '教育背景：康奈尔大学系统工程硕士（2025–2026），英属哥伦比亚大学数学学士（2021–2025）。更早的数据分析与金融实习也列在下方经历里。',
      cards: [
        {
          title: '从真实日志出发',
          description:
            '把 3,000+ 条线上对话归成条件漏听、意图混淆、多目的地拆分失败等 6 类典型错误，整理成研发可以直接动手的优化清单。',
        },
        {
          title: '先定什么叫“好”，再迭代',
          description:
            '为餐饮内容 Agent 协助建立固定测试集，按事实准确性、卖点相关性和“去 AI 化”逐轮打分，让每一版都能和上一版比。',
        },
        {
          title: '做不到的方向，及时砍掉',
          description:
            '自己做的 AI 攀岩教练只会说“再用力一点”。归因发现画面里没有岩点信息，于是砍掉这个方向，改由真人解法视频来回答。',
        },
      ],
    },
    projects: {
      eyebrow: '精选项目',
      headlineLead: '从 0 到 1 做产品，',
      headlineEmphasisPrefix: '也做',
      headlineEmphasis: '数据与工程',
      headlineSuffix: '。',
      description:
        '前两个是我独立定义并持续在做的产品，后面是更早的数据分析、机器学习和网站项目。',
      visitLabel: '访问网站',
      list: [
        {
          id: 'learning-agent',
          title: '个人学习 Agent',
          role: '0→1 个人项目 · 产品定义、搭建与迭代',
          period: '2026 年 10 月至今',
          tech: ['Claude Artifact 网页', 'LLM 对话教练', '定时任务', 'Notion / 日历同步', 'AI 编码代理（Claude Code）'],
          description:
            '针对“目标定得大、步子太模糊、坚持不下来”的自学痛点，独立定义并搭建个人学习 Agent：网页看板 + LLM 对话教练 + 每日定时任务，把学习目标拆成知识地图上的格子，每天自动排出当天一步，并同步 Notion 与日历。',
          metrics: [
            '上线初期 4 天发出约 35 条催促、回复 0 条，复盘归因为“单步太大太模糊”而非“提醒不够”：把每格拆成 5–10 分钟小步，全程显示“全部目标—第几格—第几小步”三层位置，停掉高频催促；改版前 8 天完成 0/9 步，改版后 6 天完成 26/27 步。',
            '把求职讲稿接入复习：每段标“讲出来 / 漏了”，漏掉的段按 1/3/7/14/30 天间隔回到复习队列；记不清的事实自动去会议录音转写里找原话，只采用逐字核对通过的出处，防止 AI 编造经历细节。',
            '用“验收合同 + 独立审查”管理 AI 编码代理：先写可测试的验收条目，代理实现、另开上下文审查，审查发现的问题追加进合同再修；累计 1,000+ 条验收条目、1,050 个自动化测试全部通过，网页迭代 46 版。',
          ],
        },
        {
          id: 'bouldering-app',
          title: '攀岩解法视频分享 App',
          role: '0→1 个人项目 · iOS，内测准备中',
          period: '2026 年 3 月至今',
          tech: ['Swift', 'SwiftUI', 'Supabase', '视频姿态分析', 'LLM（Qwen）', 'AI 编码代理（Claude Code / Codex）'],
          description:
            '从“AI 攀岩教练”起步，后来把问题重新定义为“和我体型接近的人怎么爬这条线”，改做真人解法视频分享。',
          metrics: [
            '独立做出视频姿态分析 + 规则判断 + LLM 解释的原型。定下合格标准“建议要具体到哪只脚踩哪里”，用约 10 段自己的攀爬视频实测，输出只有“再用力一点”这类空话；归因为画面里没有岩点信息（好不好抓连肉眼都分不出），换模型、加数据都补不回来，于 2026.10 砍掉该方向。',
            'AI 给不出的具体动作改由真人解法视频（Beta）提供，按身高臂展接近度排序，支持慢放 / 逐帧 / A-B 循环。亲测磕磕、KAYA Climb 两个同类 App 后定下 4 条产品规则，首版成败指标定为单区线路的解法视频覆盖率 ≥70%。',
            '冻结首版范围（单馆、Apple 登录、上传、人工审核），拿到首家岩馆的拍摄与发布许可，完成可演示原型和线上数据库，进入内测准备。',
          ],
        },
        {
          id: 'olist-marketplace',
          title: 'Olist 巴西电商 Marketplace 留存与履约分析',
          role: 'SQL 商业分析、BI Dashboard 与业务建议',
          tech: ['DuckDB SQL', 'CTE', '窗口函数', 'Tableau Dashboard'],
          description:
            '基于巴西电商 marketplace 订单数据,分析客户复购、收入结构、履约质量、卖家/品类风险与用户满意度之间的关系,并整理为面向业务决策的行动建议。',
          metrics: [
            '基于 99,441 笔订单搭建可复用的订单、客户与商品层 DuckDB 分析 mart,先将支付、商品明细和评论聚合到订单粒度后再关联,避免多表 join 导致收入膨胀。',
            '识别出已送达客户复购率仅约 3.0%,同时高价值一次性客户贡献约 BRL 7.98M 支付金额,据此提出 CRM 与二次购买转化建议。',
            '分析 96,478 笔已送达订单后发现晚送达率约 8.1%,且晚送达订单评分明显更低,进一步建立服务补救与卖家运营的 recommendation scorecard。',
          ],
        },
        {
          id: 'proteomics-kaggle',
          title: '蛋白质组学元数据提取 —— Kaggle 竞赛',
          role: 'NLP 工程与分析建模',
          tech: ['Python', 'NLP', 'LLM', 'difflib', 'pandas'],
          description:
            '搭建 NLP 抽取流水线,从科研论文中提取结构化的 SDRF 元数据,覆盖 71 个字段的分类体系与 15 个测试数据集。',
          metrics: [
            '深入分析评分机制(基于 difflib 的字符串相似度聚类,阈值设为 0.80),发现数值规范化而非抽取逻辑才是影响最终得分的核心因素。',
            '识别出验证集(0.754)与测试集之间 0.575 的性能差距,并通过溯源分析定位原因为训练数据上的词表过拟合。',
            '在系统比较两种方法的性能上限后,将抽取方案由基于规则调整为基于大模型,并据此重构了整体流程。',
          ],
        },
        {
          id: 'diabetes-readmission',
          title: '糖尿病住院再入院风险建模',
          role: '机器学习与临床风险建模',
          period: '2025 年 9 月至今',
          tech: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'SHAP'],
          description:
            '基于美国多中心队列的住院、诊断、用药与就诊数据,搭建避免数据泄漏的 30 天糖尿病再入院风险预测流水线。',
          metrics: [
            '基于美国 130 家医院、71,518 名患者共 101,766 次住院记录,构建 160 维特征集,并采用患者层面的 70/10/20 训练/校准/测试划分,有效避免数据泄漏。',
            '对 Logistic 回归、随机森林、梯度提升及 XGBoost 进行基准测试,最终最佳模型在留出集上的 AUROC 达 0.668、AUPRC 达 0.230。',
            '通过等温回归重校准将 XGBoost 的期望校准误差由 0.342 降至 0.004,进一步引入 Split Conformal 预测(经验覆盖率 90.1%),并完成 SHAP 可解释性分析及子群公平性审计。',
          ],
        },
        {
          id: 'food-delivery',
          title: '双端外卖系统',
          role: '全栈工程师与数据库架构',
          tech: ['Oracle SQL', 'Node.js', 'HTML/CSS', '数据库范式化'],
          description: '设计稳定可靠的关系型数据库与双端 Web 应用,支持实时外卖业务的日常运营。',
          metrics: [
            '通过 3NF 范式化设计,确保关键数据的完整性与一致性。',
            '实现前端界面与后端服务之间的实时数据同步,保障业务连续性。',
          ],
        },
        {
          id: 'time-series',
          title: '时间序列建模(加拿大劳动力)',
          role: '数据分析师',
          tech: ['R', 'SARIMA', 'Holt-Winters', '统计推断'],
          description:
            '针对加拿大工时数据搭建时间序列预测模型,辅助相关方进行劳动力资源规划与配置。',
          metrics: [
            '通过优化 AIC 参数提升模型的预测精度。',
            '以可视化方式呈现 95% 置信区间的预测结果,便于相关方理解与沟通。',
          ],
        },
        {
          id: 'photo-site',
          title: 'DUNDUN — 摄影作品站',
          role: '独立开发 · Astro、Cloudflare 边缘',
          period: '2026 年',
          tech: ['Astro', 'TypeScript', 'Cloudflare Pages', 'Cloudflare R2', 'sharp', 'Edge Functions'],
          description:
            '已上线的摄影作品站:Astro 静态前端 + Cloudflare R2 对象存储 + 边缘 Pages Functions。公开相册直连 CDN;私密相册经口令鉴权后以短时效签名 URL 分发,未公开的作品在公网上无法被直接寻址。',
          metrics: [
            '已上线 dundun-photo.com,四个相册共 130+ 张照片,存储与流量成本每月约 $2–5。',
            '基于 sharp 的同步管线自动生成缩略图与 2560px 展示图、读取 EXIF 并上传 R2——单张 33MB 原图压至 716KB,全分辨率原图不出现在公网。',
            '私密相册鉴权在边缘完成:口令 → HMAC 会话 cookie → 短时效 R2 预签名 URL,并以 8 项请求用例端到端验证。',
            '自研散布画廊(无限环绕画布),并为每册绘制拍摄地地图,标注冰岛、日本、加拿大各张照片的实际拍摄位置。',
          ],
          link: 'https://dundun-photo.com',
        },
      ],
    },
    experience: {
      eyebrow: '工作经历',
      headline: '做 AI 产品，有数据分析底子',
      description:
        '2026 年的两段 AI 产品经理实习，以及更早在多伦多和上海的数据与金融实习。',
      list: [
        {
          id: 'kayak',
          company: 'KAYAK',
          role: 'AI 产品经理实习生',
          location: '美国',
          period: '2026.05 – 2026.09',
          achievements: [
            '协助负责对话式旅行搜索功能“Ask AI”的多轮意图理解与交互体验优化，通过 3,000+ 条真实日志的精细化错误归因与规则草案设计，支持团队降低无效追问并提升搜索转化率。',
            '意图解析与结构化链路：负责“Ask AI”核心搜索链路优化，设计自然语言到后端结构化查询参数的映射逻辑，将“预算八千找个海岛”等模糊需求精准转化为可执行的结构化搜索条件。',
            '大规模日志归因与评测：独立完成 3,000+ 条线上真实对话的人工标注与归因分析，整理出条件漏听、意图混淆、多目的地拆分失败等 6 类典型错误，输出可落地的研发优化清单。',
            '对话规则草案设计：针对高频重复追问痛点，起草 2 条对话约束规则建议（缺条件仅追问一次、用户确认即锁定条件），与研发评审并推动交互向“确认即搜”收敛。',
            '实验验证与商业闭环：协助团队推进线上 A/B 测试，参与对齐研发与数据侧对“一次对话”的统计口径；跟进实验数据显示，新规则组条件填齐率相对提升 18%，重复追问率相对下降 25%。',
          ],
        },
        {
          id: 'serendipity-one',
          company: 'Serendipity One Inc.（ZooWork）',
          role: 'AI 产品经理实习生',
          location: '美国',
          period: '2026.01 – 2026.05',
          achievements: [
            '参与北美餐饮社媒内容 Agent 的内容质量标准制定与评测优化，通过商家需求调研、竞品内容标杆分析及多轮测试集打分，协助团队迭代生成效果与内容稳定性。',
            '商家资料字段梳理：参与北美餐厅主理人访谈并整理纪要，提炼多家门店的共性信息需求，将门店类型、核心客群、主推卖点整理为标准化入驻信息表，减少新餐厅接入时的重复调研成本。',
            '行业内容基准：逐条标注分析 2,000–3,000 条 Instagram 餐饮账号公开帖子与评论，从开头钩子（Hook）、标签、标题三维度归纳高互动写法并整理成内容质量评估标准，按月抽样对比更新过时写法。',
            '测试集打分与版本对比：协助建立固定测试集，围绕事实准确性、卖点相关性及“去 AI 化”等维度对 Agent 生成文案进行逐轮人工评测打分，为 Prompt 与规则迭代提供效果对比依据。',
            '不合格类型归因：梳理测试中的不合格案例，归纳出资料缺失、规则不清、AI 幻觉等主要问题，记录跨版本迭代缺陷并协助整理标准内容模块以提升生成稳定性。',
          ],
        },
        {
          id: 'aifuku',
          company: 'Aifuku',
          role: '数据科学实习生',
          location: '加拿大多伦多',
          period: '2025.01 – 2025.05',
          achievements: [
            '通过编写复杂 PostgreSQL 校验查询,维护 9 张核心表生产数据库的 Metabase 运营报表准确性;与运营团队协作定位数据异常、解决数据质量问题。',
            '搭建 Mage ETL 流程,自动解析银行与信用卡对账单 PDF 为结构化 JSON(调用 Gemini 大模型),实现台账对账自动化,减少人工录入与处理错误。',
            '对 5 个关联业务实体进行根因分析,梳理表结构与数据质量问题并跨部门沟通推动修复,提升报表数据可靠性。',
          ],
        },
        {
          id: 'grow-investment',
          company: 'GROW 思睿',
          role: '数据分析实习生',
          location: '中国上海',
          period: '2024.05 – 2024.08',
          achievements: [
            '为公司可转债产品搭建内部 Python 数据看板:将多年逐日业绩数据整合为 KPI 指标、趋势与波动率图表,供技术与非技术同事共用同一口径,替代临时翻数据的沟通方式。',
            '配合机构客户对公司的尽职调查,完成 10 余份尽调问卷(DDQ,单份约 30–50 题):撰写清晰、简明的书面答复并交叉核对内部记录,确保客户材料口径准确一致。',
            '整合宏观经济指标、利率走势与市场情绪数据开展量化市场研究,与资深分析师协作输出分析报告,支持机构客户投资决策。',
          ],
        },
        {
          id: 'sinolink',
          company: '国金证券股份有限公司',
          role: '数据分析实习生(投资银行部)',
          location: '中国上海',
          period: '2023.06 – 2023.08',
          achievements: [
            '对拟募资约 4.6 亿元的沪主板申报企业开展财务尽职调查,交叉核查十余名高管三年期银行流水(逾 20 万条交易)与公司账目,筛查出数十笔大额异常往来并形成待落实清单。',
            '计算 Sharpe、Sortino、Beta、波动率与相关性指标,形成组合绩效和风险管理报告,支持内部决策。',
          ],
        },
      ],
    },
    skills: {
      eyebrow: '技能',
      headlineLead: '做 AI 产品，',
      headlineEmphasis: '用数据说话',
      description: '做 AI 产品时用到的方法，以及常用工具。',
      coreCompetencies: 'AI 产品',
      toolStack: '工具栈',
      languages: '语言',
      skillList: [
        { subject: '对话意图识别', description: '把模糊需求映射成结构化搜索条件（KAYAK）。' },
        { subject: '错误归因', description: '标注 3,000+ 条线上对话，归纳 6 类典型错误（KAYAK）。' },
        { subject: '评测集设计', description: '为生成内容建立固定测试集和打分维度（ZooWork）。' },
        { subject: 'A/B 实验', description: '对齐统计口径，跟进实验数据（KAYAK）。' },
        { subject: 'Prompt 与 Agent 工作流', description: '对话教练、定时任务与出处核对（个人学习 Agent）。' },
      ],
      toolStackList: [
        { label: '数据', stack: 'SQL, Python, Excel, Tableau' },
        { label: 'AI 编码代理', stack: 'Claude Code, Codex' },
        { label: '协作', stack: 'Notion' },
      ],
      languageList: ['中文（母语）', '英文（专业工作水平）', '日语（基础）'],
    },
    contact: {
      eyebrow: '联系我',
      headlineLead: '在做 AI 产品？',
      headlineEmphasis: '聊聊吧',
      headlineSuffix: '。',
      description: '我在找 AI 产品经理方向的机会，发邮件最快能联系到我。',
      emailCta: '发邮件联系',
      downloadResume: '下载简历',
      location: '中国上海',
      linkedinLabel: '领英',
      githubLabel: 'GitHub',
      blogLabel: '个人博客',
      copyrightSuffix: 'Tao (Tony) Jin 版权所有。全站从零设计与构建。',
    },
    seo: {
      title: '金韬 (Tao Jin) | AI 产品经理 · 康奈尔 M.Eng 2026 届',
      description:
        '金韬的个人作品集：AI 产品经理。KAYAK 对话式搜索、ZooWork 内容 Agent 评测，以及两个 0→1 个人项目。康奈尔大学系统工程硕士、UBC 数学本科。',
      keywords:
        'AI 产品经理, 产品经理, 对话式搜索, 意图识别, 错误归因, 评测集, A/B 实验, Prompt, Agent, KAYAK, ZooWork, SQL, Python, 康奈尔, UBC, 上海',
      jobTitle: 'AI 产品经理',
      ogTitle: '金韬 | AI 产品经理',
      ogDescription:
        'KAYAK 对话式搜索 · ZooWork 内容 Agent 评测 · 两个 0→1 个人项目。康奈尔大学系统工程硕士 · UBC 数学本科。',
    },
    toggle: {
      ariaLabel: '切换语言',
      en: 'EN',
      zh: '中文',
    },
  },
};
