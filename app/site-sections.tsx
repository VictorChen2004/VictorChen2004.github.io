import Image from "next/image";
import Link from "next/link";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://victorchen2004.github.io";

const scholarPages = {
  "Bin Liu": "https://sme.cuhk.edu.cn/en/teacher/134",
  "Emily Zheng": "https://sme.cuhk.edu.cn/en/teacher/158",
  "Chuan Shi": "https://sds.cuhk.edu.cn/en/teacher/1777",
  "Shaoshuang Yang": "https://sme.cuhk.edu.cn/en/teacher/2859",
  "Myungun Kim": "https://www.econ.cam.ac.uk/people/academic/myungun-kim",
  "Yangbo Song": "https://sme.cuhk.edu.cn/en/teacher/138",
  "Haichun Ye": "https://sme.cuhk.edu.cn/en/teacher/172",
  "Shirley Xiao": "https://hss.cuhk.edu.cn/en/teacher/419",
  "David Y. Yang": "https://www.davidyyang.com/",
  "Shaoda Wang": "https://harris.uchicago.edu/directory/shaoda-wang",
  "Jonathan Weigel": "https://jonathanweigel.com/",
  "Yueyuan Ma": "https://www.yueyuanma.com/",
  "Jian Wang": "https://sme.cuhk.edu.cn/en/teacher/124",
  "Jieshuang He": "https://sme.cuhk.edu.cn/en/teacher/151",
  "Zhongchen Hu": "https://sme.cuhk.edu.cn/en/teacher/1546",
  "Zhuoxiang (Shawn) Zhou": "https://www.shawn-zhou.com/"
};

function Scholar({ name }: { name: keyof typeof scholarPages }) {
  return (
    <a className="scholar-link" href={scholarPages[name]} target="_blank" rel="noreferrer">
      {name}
    </a>
  );
}

type ResearchProject = {
  category: "Working paper" | "Work in progress" | "Selected writing";
  year: string;
  title: string;
  collaborators?: React.ReactNode;
  location: string;
  note?: string;
  highlight: string;
  details?: string[];
  href?: string;
  linkLabel?: string;
};

const researchProjects: ResearchProject[] = [
  {
    category: "Working paper",
    year: "Aug 2026–present",
    title: "Robust Trust with Multiple Advisers",
    collaborators: <>Supervised by Prof. <Scholar name="Bin Liu" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    note: "Accepted by GBA AI Alliance Conference (GAAC 2026)",
    highlight:
      "A sharp one-half alignment threshold identifies when multiple advisers retain positive worst-case value against coordinated strategic misalignment.",
    details: [
      "Developed a robust decision model in which a decision-maker consults K potentially misaligned advisers who observe common evidence and may coordinate strategically.",
      "Proved that positive worst-case value is possible if and only if each adviser is aligned with probability above one half for any finite K.",
      "Under symmetric posteriors and quadratic loss, derived the exact margin-ladder aggregation rule and arbitrary-K saddle point; built a deterministic 24-case audit with independent linear-programming cross-checks for K ≤ 3 and explicit theorem boundaries.",
    ],
    href: "/papers/robust-trust-with-multiple-advisers-v3.pdf",
    linkLabel: "Paper v3.0",
  },
  {
    category: "Working paper",
    year: "Dec 2025–present",
    title:
      "Factory Parents, Classroom Outcomes: Occupational Networks and Peer Effects in Education",
    collaborators: <>Advisor: Prof. <Scholar name="Emily Zheng" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    note:
      "Accepted by the 2nd China Education Economics Seminar\nSupported by the 29th & 30th URA",
    highlight:
      "Using random classroom assignment, the study finds that a ten-percentage-point increase in peers from production-worker families reduces standardized academic scores by approximately 0.21 standard deviations.",
    details: [
      "We study how exposure to classmates from manufacturing and production-worker families affects academic achievement in urban Chinese middle schools. Using the random assignment of students to classrooms within school-grade cohorts in the China Education Panel Survey (CEPS), we find that a ten-percentage-point increase in the share of peers with production-worker parents reduces standardized academic scores by approximately 0.21 standard deviations.",
      "The effect is robust across specifications and appears in mathematics, Chinese, and English. Parent questionnaire data show declines in engagement with children’s friendship networks, inter-family connections, peer-relationship communication, school discussion, confidence in children’s academic futures, and parent-initiated teacher contact.",
      "Parents in classrooms with more working-class families also report lower evaluations of the educational environment. Falsification tests using business and service-sector workers yield null effects, pointing to the role of occupationally shaped social-capital networks in educational inequality.",
      "The linked five-page overview focuses on school discussions at home and parent-initiated contact with teachers.",
    ],
    href: "/papers/factory-parents-classroom-outcomes-overview.pdf",
    linkLabel: "Research Overview",
  },
  {
    category: "Working paper",
    year: "May 2025–present",
    title: "Retail Money Flows and Stock Returns in China",
    collaborators: <>With Prof. <Scholar name="Chuan Shi" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    highlight:
      "Chinese high-frequency data show robust stock-return predictability from small-order net inflows, including significant alpha after controlling for salient behavioral pricing factors.",
    details: [
      "Contributed to a quantitative asset-pricing paper on the predictive power of small-order net inflows using Chinese tick-by-tick transaction data from 2018–2024; constructed flow indicators and calibrated trade-direction and size-threshold definitions.",
      "Conducted Fama–MacBeth regressions across multiple size thresholds and net-flow estimation methods, and implemented univariate and double portfolio sorts to test representative strategies.",
      "Performed orthogonalization to control for confounding effects and examined interactions between small-order signals and behavioral pricing factors such as salience, documenting significant alpha in double-sorted portfolios.",
      "Independently wrote core methodology, data-construction, and empirical-results sections and developed the analytical code in Python and R for factor modeling, signal engineering, and high-frequency data cleaning.",
    ],
    href: "https://drive.google.com/file/d/1b4wtSL_Q2i9IbBTDoFE8WYkNQaI-QWYy/view",
    linkLabel: "Paper",
  },
  {
    category: "Working paper",
    year: "May 2025–present",
    title:
      "Who Moves Up? Entrepreneurial Risk Preferences and Small-Firm Trajectories",
    collaborators: <>With Prof. <Scholar name="Shaoshuang Yang" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    note: "Supported by the 31st and 32nd Undergraduate Research Awards (URA)",
    highlight:
      "Across 83,854 baseline merchants, owner risk ratings predict both greater upward sales-rank mobility and more movement in the upper and lower tails; the level relationships are interpreted as conditional rather than causal.",
    details: [
      "Co-developed an empirical study linking 4.37 million Alipay merchant-months for 100,000 micro-merchants from 2020–2023 to consequential financial-suitability risk ratings; constructed mobility, tail, volatility, credit, portfolio, and lockdown-exposure measures.",
      "Designed the 2020-baseline trajectory analysis and documented a 1.24-percentile higher 2023 sales rank and a 1.87-percentage-point higher probability of entering the top quartile per rating unit, conditional on baseline rank.",
      "Estimated merchant and province-month fixed-effects lockdown models and a leave-one-out IV sensitivity analysis; kept event and IV evidence diagnostic because of pre-trend and exclusion concerns.",
    ],
  },
  {
    category: "Working paper",
    year: "Jun–Aug 2025",
    title:
      "Beyond Patents: R&D, Capital, and the Productivity Puzzle in Early-Stage High-Tech Firms",
    collaborators: <>Advisor: Prof. <Scholar name="Myungun Kim" />, University of Cambridge</>,
    location: "Cambridge, United Kingdom (Remote)",
    note: "Best Paper · Cambridge Online Summer Research Programme 2025",
    highlight:
      "The study separates the signaling value of patents from the performance effects of R&D spending in early-stage Chinese high-tech firms.",
    details: [
      "Conducted an independent empirical study of innovation and productivity in Chinese high-tech startups using a proprietary 2020–2024 dataset of patent records, R&D expenditures, and firm-performance indicators.",
      "Used quantitative analysis and mechanism-based reasoning to examine the signaling role of patents and the performance impact of R&D investment, identifying heterogeneity across industries and regions.",
      "Received the programme’s Best Paper award and presented the findings at its academic research conference.",
    ],
    href: "https://ssrn.com/abstract=5365829",
    linkLabel: "SSRN preprint",
  },
  {
    category: "Work in progress",
    year: "Aug 2026–present",
    title:
      "Who Gets Cut Out? Generative AI and the Reorganization of Knowledge Work inside Firms",
    collaborators: <>With <Scholar name="Zhuoxiang (Shawn) Zhou" /></>,
    location: "Shenzhen, China",
    highlight:
      "A China-first research design asks whether generative AI compresses organizational handoffs and reorganizes front-, middle-, and back-office knowledge work.",
  },
  {
    category: "Working paper",
    year: "Sep 2026–present",
    title: "The Downside of Digital Progress? Broadband Expansion and Crime in China",
    collaborators: "With Zhifan CHEN, CUHK-Shenzhen",
    location: "Shenzhen, China",
    highlight:
      "Using the staggered Broadband China pilots, this study examines how broadband expansion affects recorded crime and how reporting, investigation, and case progression contribute to that measure.",
    details: [
      "Uses the timing of Broadband China pilot designation and links city-level data to criminal judgments from China Judgments Online.",
      "Compares judgment-based crime rates with survey and administrative measures to distinguish changes in offending from changes in how cases enter the records.",
      "Examines reporting, digital investigation, and court intake. The linked slides include the presentation and its appendix.",
    ],
    href: "/papers/the-downside-of-digital-progress-slides.pdf",
    linkLabel: "Slides",
  },
  {
    category: "Selected writing",
    year: "Sep–Dec 2025",
    title:
      "A Bayesian Game of Online Accusations",
    collaborators: <>Advisor: Prof. <Scholar name="Yangbo Song" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    highlight:
      "The model shows how platform amplification and weak reputational penalties can sustain digital witch-hunt equilibria even when guilt is highly uncertain.",
    details: [
      "Developed a Bayesian game in which a Key Opinion Leader with noisy private information decides whether to accuse a target, while a continuum of users who observe only the accusation choose whether to join a collective attack or exercise restraint.",
      "Characterized Perfect Bayesian Equilibria under pooling and separating accusation strategies, identifying conditions under which platform amplification and weak reputational penalties generate self-reinforcing digital witch-hunt equilibria despite substantial uncertainty about guilt.",
      "Extended the model to competing KOLs with independent signals and pile-on complementarities, as well as dynamic reputational penalties that accumulate over time, showing how corroboration, attention competition, and forward-looking discipline reshape accusation standards and crowd behavior.",
    ],
    href: "/materials/a-bayesian-game-of-online-accusations.pdf",
    linkLabel: "Read paper",
  },
  {
    category: "Selected writing",
    year: "Sep–Dec 2025",
    title:
      "When Structure Beats Flexibility: A Comparative Study of TGARCH and LSTM Forecasting in Bitcoin Markets",
    collaborators: <>Advisor: Prof. <Scholar name="Haichun Ye" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    highlight:
      "In a controlled 500-day out-of-sample comparison, TGARCH’s advantage over LSTM is concentrated in volatility forecasting rather than return prediction.",
    details: [
      "Compared AR(1)–GARCH and TGARCH econometric models with LSTM neural networks for forecasting Bitcoin returns and volatility using daily 2015–2025 data in EViews and Python.",
      "Established key cryptocurrency-market stylized facts and implemented an ARMA–(T)GARCH selection and diagnostic pipeline using ADF tests, ARCH–LM tests, BIC-based selection, and post-estimation Q-statistics.",
      "Designed a transparent 500-day out-of-sample framework with identical information sets across models, showing that TGARCH’s predictive edge arises from explicitly structured conditional-variance dynamics, with the largest gains in volatility forecasting.",
    ],
    href: "/papers/when-structure-beats-flexibility-paper.pdf",
    linkLabel: "Paper",
  },
  {
    category: "Selected writing",
    year: "Sep 2024–Mar 2025",
    title:
      "Sexual Minorities’ Perspectives on Feminism: A Dialogue Between Gender and Sexuality",
    collaborators: <>Advisor: Prof. <Scholar name="Shirley Xiao" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    note: "Accepted by the CUHK-Shenzhen Undergraduate Research Conference 2024",
    highlight:
      "Interviews and intersectionality-based analysis examine how overlapping gender and sexual identities shape coalition-building and social preferences.",
    details: [
      "Investigated how overlapping identities shape group alignment and social preferences through semi-structured interviews and inductive thematic coding.",
      "Analyzed structural and normative constraints on identity-based coalition-building using intersectionality theory and comparative case analysis.",
      "Derived implications for preference formation, collective-action dynamics, and the design of more inclusive social policies.",
    ],
    href: "https://drive.google.com/file/d/1k3uX-1eUMcWRaJUmmeTaLarc_7PFkzBc/view",
    linkLabel: "Read paper",
  },
  {
    category: "Selected writing",
    year: "Sep 2024",
    title:
      "Research on Production Process Decision-making Based on Defect Rate Optimization",
    location: "Shenzhen, China",
    note:
      "Second Prize · Guangdong Contemporary Undergraduate Mathematical Contest in Modeling",
    highlight:
      "A production-chain optimization model combines one-sided sampling tests, genetic algorithms, and Monte Carlo simulation to balance quality assurance with cost.",
    details: [
      "Developed a sampling-inspection model using one-sided hypothesis testing and statistical distributions, minimizing inspections while ensuring quality.",
      "Built a cost–revenue optimization model for the full production chain in Python, incorporating enumeration and genetic algorithms for decision-making.",
      "Applied Monte Carlo simulations to estimate defect rates under uncertainty and adjusted strategies accordingly.",
      "Produced visualized outputs and evaluated trade-offs between precision and computational cost.",
    ],
  },
];

const researchGroups = [
  {
    title: "Working Papers",
    tone: "terracotta",
    projects: researchProjects.filter(
      (project) => project.category === "Working paper",
    ),
  },
  {
    title: "Work in Progress",
    tone: "sienna",
    projects: researchProjects.filter(
      (project) => project.category === "Work in progress",
    ),
  },
  {
    title: "Selected Writing",
    tone: "rosewood",
    projects: researchProjects.filter(
      (project) => project.category === "Selected writing",
    ),
  },
];

const researchAssistantExperience = [
  {
    dates: "Sep–Dec 2026",
    title: "International Power",
    role: "Research Assistant",
    organization: <>Supervised by Prof. <Scholar name="David Y. Yang" />, Harvard University</>,
    location: "Shenzhen, China (Remote)",
    highlight:
      "Maintained empirical and replication workflows for research on how economic interdependence shapes geopolitical power.",
    details: [
      "Maintained and extended Python and Stata workflows linking bilateral trade, ICEWS events, Gallup and Pew surveys, and input-output data.",
      "Implemented and validated shift-share instruments on complete sectoral support; reconciled 2SLS estimates with Rotemberg decompositions and examined robustness across specifications.",
      "Reproduced latent geopolitical-preference estimates and pairwise Wasserstein distances using numerical optimization and optimal transport; cross-checked tables and figures against the manuscript and prepared documented public and restricted-data replication packages.",
    ],
  },
  {
    dates: "Jun 2026–present",
    title:
      "Machine Learning for Chinese Court-Video Transcription and Role Attribution",
    role: "Research Assistant",
    organization:
      <>Supervised by Prof. <Scholar name="Shaoda Wang" />, University of Chicago</>,
    location: "Remote",
    highlight:
      "Audited and extended a two-stage pipeline for timestamped, speaker-diarized Chinese court-hearing transcripts and courtroom-role attribution, while keeping accuracy claims tied to a planned gold-set evaluation.",
    details: [
      "Audited and extended a two-stage machine-learning pipeline that converts Chinese court-hearing video and audio into timestamped, speaker-diarized transcripts and courtroom-role labels using ffmpeg, FunASR Paraformer, CAM++/3D-Speaker, and LLM-assisted classification.",
      "Stabilized batch orchestration and model interfaces; added structured logging, cache controls, and restart-oriented processing, and diagnosed timestamp, runtime, speaker-mixing, and empty-output failure modes rather than treating file existence as validated accuracy.",
      "Designed a 20–30-case pilot and an approximately 200-hearing gold-set evaluation plan covering CER, timestamp alignment, diarization error rate, role-attribution F1, runtime, failures, and cost; prepared a Windows/GPU handoff for scalable execution.",
    ],
  },
  {
    dates: "May–Dec 2026",
    title: "Speech Recognition and Treatment-Compliance Analysis in Congo",
    role: "Research Assistant",
    organization:
      <>Supervised by Prof. <Scholar name="Jonathan Weigel" />, University of California, Berkeley</>,
    location: "Berkeley, United States",
    highlight:
      "Coordinated field-data quality checks and treatment-compliance preparation for a church-level randomized experiment in Kananga.",
    details: [
      "Reconciled recruitment, pastor-delivery, sermon-coding, and endline records with treatment assignments, documenting church replacements and field exceptions for the research team.",
      "Prepared and verified two endline cohorts of 444 eligible property owners across 42 churches using actual treatment-delivery dates and four subsequent Sundays; preserved 1,255 existing records and matched 444 respondent photographs to the field case list.",
      "Audited sermon coverage by church and Sunday against SurveyCTO submissions, Dropbox audio, and independent observation recordings, distinguishing files not found in checked folders from confirmed missing recordings.",
      "Assessed French–Tshiluba speech-recognition limitations using Whisper and Meta MMS, and reviewed a separate sermon-transcription pipeline for methods potentially reusable in treatment-compliance analysis.",
    ],
  },
  {
    dates: "Jul–Sep 2025",
    title: "Technology-Driven Market Concentration through Idea Allocation",
    role: "Research Assistant",
    organization:
      <>Supervised by Prof. <Scholar name="Shaoshuang Yang" />, CUHK-Shenzhen, and Prof. <Scholar name="Yueyuan Ma" />, University of California, Santa Barbara</>,
    location: "Shenzhen, China",
    highlight:
      "Converted patent-citation and market-concentration methods from the literature into reproducible Stata and graph-analysis workflows.",
    details: [
      "Helped construct Herfindahl–Hirschman Index measures of market concentration and translated established algorithms from the literature into reproducible Stata code.",
      "Processed USPTO patent data to calculate backward- and forward-citation indices and reviewed patent documents, citation records, and related literature to characterize novelty and idea quality.",
      "Built a citation graph linking citing and cited patents, implemented graph-based centralization and decentralization measures, proposed algorithmic refinements, and documented the empirical workflow.",
    ],
  },
  {
    dates: "Jun–Aug 2025",
    title:
      "Collaborative Growth and Global Win-Win: An Overview of China’s Key Industry Clusters Going Global",
    role: "Research Assistant · Report Author",
    organization:
      <>Supervised by Prof. <Scholar name="Jian Wang" /> and Prof. <Scholar name="Jieshuang He" />, CUHK-Shenzhen · Center for China’s Economic and Outbound Strategy, Shenzhen Finance Institute</>,
    location: "Shenzhen, China",
    highlight:
      "Synthesized more than 300 reports and cases into a strategic account of how China’s pan-cultural industry cluster expands globally.",
    details: [
      "Co-authored a comprehensive report on outbound-expansion strategies in China’s pan-cultural industry cluster, identifying success patterns, structural challenges, and policy recommendations from more than 300 reports and case studies.",
      "Compared the global expansion paths of Chinese and foreign firms across upstream, midstream, and downstream sectors; produced economic visualizations and integrated cross-industry findings into a unified narrative.",
      "Worked with the Global Relations Project Team from Southern California to place the findings in a broader international context.",
    ],
  },
  {
    dates: "Aug 2024–Mar 2025",
    title:
      "The Obstacles Faced by Female Entrepreneurs When Attempting to Recruit Talent",
    role: "Research Assistant",
    organization: <>Supervised by Prof. <Scholar name="Zhongchen Hu" />, CUHK-Shenzhen</>,
    location: "Shenzhen, China",
    highlight:
      "Supported a LinkedIn field experiment comparing employer responses to otherwise identical firms that differed only in the founder’s gender.",
    details: [
      "Reviewed the literature on recruitment barriers and the internalization of discrimination in hiring processes.",
      "Conducted and operated online field experiments through LinkedIn and maintained platform profiles to protect the validity and integrity of the design.",
      "Collected employer-response data for firms identical in their basic characteristics except for the founder’s gender, enabling measurement of women’s employment conditions in the relevant industry.",
    ],
  },
];

type Material = {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  links?: { label: string; href: string }[];
  imageWidth?: number;
  imageHeight?: number;
};

const materialSections: { title: string; items: Material[] }[] = [
  {
    title: "Paper Reading & Learning",
    items: [
      {
        label: "Paper Presentation · October 2026",
        title: "International Power",
        description:
          "My presentation of Ernest Liu and David Y. Yang’s International Power, based on the June 9, 2026 paper draft. The slides cover the model, measurement, empirical evidence, and technical methods; a separate handout develops the derivations and research design in more detail. These materials describe that draft, not later manuscript revisions.",
        image: "/materials/international-power-slides.png",
        imageAlt: "Cover of the International Power paper presentation",
        href: "/materials/international-power-slides.pdf",
        links: [
          { label: "Presentation slides (PDF)", href: "/materials/international-power-slides.pdf" },
          { label: "Audience handout (PDF)", href: "/materials/international-power-handout.pdf" },
        ],
        imageWidth: 1200,
        imageHeight: 675,
      },
      {
        label: "Economics Paper Presentation",
        title: "Status Externalities in Education and Low Birth Rates in Korea",
        description:
          "I present Kim, Tertilt, and Yum’s 2024 American Economic Review paper on how competition over children's education may affect fertility in Korea. The slides explain the evidence on education-spending spillovers, the calibrated household model, and policy counterfactuals that raise fertility while potentially reducing educational investment and future welfare.",
        image: "/materials/status-externalities-education-korea.png",
        imageAlt:
          "Title slide for a presentation on status externalities in education and low birth rates in Korea",
        href: "/materials/status-externalities-education-korea-presentation.pdf",
        imageWidth: 945,
        imageHeight: 532,
      },
      {
        label: "Cornell University Presentation · May 29, 2026",
        title: "Robust Trust",
        description:
          "This presentation studies Robust Trust by Piotr Dworczak and Alex Smolin (2026). I explain how a decision-maker should use advice when an expert may be aligned or adversarial, focusing on trust-region strategies that follow reports inside a trusted set and clip extreme recommendations through Bregman projection.",
        image: "/materials/robust-trust.png",
        imageAlt:
          "Cover slide for a Cornell University presentation on Robust Trust",
        href: "/materials/robust-trust-presentation.pdf",
        imageWidth: 945,
        imageHeight: 532,
      },
      {
        label: "Cornell University Presentation · May 28, 2026",
        title:
          "Friend or Foe: Delegating to an AI Whose Alignment is Unknown",
        description:
          "This presentation studies Friend or Foe by Fudenberg and Liang (2025). I trace how a designer should choose what information to reveal to an AI whose alignment is uncertain, highlighting the efficient frontier between best- and worst-case payoffs and the result that greater distrust withdraws AI access subgroup by subgroup.",
        image: "/materials/friend-or-foe-ai-alignment.png",
        imageAlt:
          "Cover slide for a Cornell University presentation on delegating to an AI whose alignment is unknown",
        href: "/materials/friend-or-foe-ai-alignment-presentation.pdf",
        imageWidth: 945,
        imageHeight: 532,
      },
      {
        label: "Chinese Economy · September 2025",
        title: "Presentation for Chinese Economy Course",
        description:
          "In this presentation, we studied Getting Ahead in the Communist Party: Explaining the Advancement of Central Committee Members in China (2012), written by Victor Shih and co-authors. We followed the paper from its introduction and motivation through its conclusion, while also discussing possible updates and related trends in contemporary China.",
        image: "/materials/chinese-economy.png",
        imageAlt:
          "Cover slide for a presentation on Getting Ahead in the Communist Party",
        href: "https://drive.google.com/file/d/1u9da43kVG5i8SrbUvir92hv4Q1Ntb24e/view",
      },
      {
        label: "AI Paper Study Panel · 2024",
        title: "Presentation for AI Paper Study Panel",
        description:
          "I presented AI Can Help People Feel Heard, but an AI Label Diminishes This Impact, by Yidan Yin, Nan Jia, and Cheryl J. Wakslak. I particularly enjoyed this paper: it offers a thoughtful perspective on the relationship between AI and human beings and develops a clever way to quantify that relationship. Its conclusion has continued to resonate with me in daily life.",
        image: "/materials/ai-paper-study.png",
        imageAlt:
          "Cover slide for a presentation on AI labels and perceived understanding",
        href: "https://drive.google.com/file/d/17V3ixmgMdEnShVKJaiIHxeD6KrX13tMZ/view",
      },
      {
        label: "Econometrics & Instrumental Variables · December 2024",
        title: "Presentation for Econometrics and IV Course",
        description:
          "I presented The Colonial Origins of Comparative Development: An Empirical Investigation, by Daron Acemoglu, Simon Johnson, and James A. Robinson. I was especially impressed by the paper’s instrumental-variable design and explained its intuition and basic logic to develop a clearer understanding of how an IV should be chosen.",
        image: "/materials/colonial-origins.png",
        imageAlt:
          "Cover slide for a presentation on the colonial origins of comparative development",
        href: "https://drive.google.com/file/d/19fJ8uhVBgF9Uwo_Z2ORYQtc0ZciDEdZF/view",
      },
    ],
  },
  {
    title: "Presentations & Talks",
    items: [
      {
        label: "GAAC 2026 · 20-Minute Presentation",
        title: "Robust Trust with Multiple Advisers",
        description:
          "This 20-minute GAAC 2026 presentation introduces my working paper Robust Trust with Multiple Advisers. It explains the aggregation problem with multiple potentially misaligned advisers, the sharp one-half alignment threshold, and the margin-ladder rule that protects worst-case value even when advisers coordinate.",
        image:
          "/materials/robust-trust-with-multiple-advisers-gaac-2026.png",
        imageAlt:
          "Cover slide for the GAAC 2026 presentation Robust Trust with Multiple Advisers",
        href:
          "/materials/robust-trust-with-multiple-advisers-gaac-2026-20min.pdf",
        imageWidth: 1134,
        imageHeight: 638,
      },
      {
        label: "Sociological Methods · September 2026",
        title: "Doing Sociology in the Field",
        description:
          "This talk draws on my participant observation in a Wuhan gay bar and semi-structured interviews with four gay students at CUHK-Shenzhen. I focus on field access, note-taking, interview design, consent, and how I revised my approach when methods failed. These small samples illuminate particular settings and perspectives rather than population-level patterns.",
        image: "/materials/doing-sociology-in-the-field.png",
        imageAlt: "Title slide for Doing Sociology in the Field",
        href: "/materials/doing-sociology-in-the-field-presentation.pdf",
        imageWidth: 945,
        imageHeight: 532,
      },
    ],
  },
  {
    title: "Course Reviews & Lecture Notes",
    items: [
      {
        label: "ECO2011 · Midterm Review · October 2026",
        title: "Microeconomics Midterm Review",
        description:
          "A step-by-step review of principles, comparative advantage, supply and demand, elasticity, welfare, policy interventions, and introductory trade. The presentation PDF retains the progressive classroom reveals; the reading edition shows each completed slide once. These public teaching editions omit the personal introduction.",
        image: "/materials/eco2011-midterm-review.png",
        imageAlt: "Cover of the ECO2011 microeconomics midterm review",
        href: "/materials/eco2011-midterm-review-presentation.pdf",
        links: [
          { label: "Presentation PDF", href: "/materials/eco2011-midterm-review-presentation.pdf" },
          { label: "Reading edition PDF", href: "/materials/eco2011-midterm-review-reading.pdf" },
        ],
        imageWidth: 1200,
        imageHeight: 675,
      },
      {
        label: "Advanced Industrial Organization · Version 2",
        title: "Advanced IO Study Notes",
        description:
          "My notes from Hui Shen’s course cover firms and consumers, static and dynamic competition, product differentiation, and collusion. Each lecture includes worked derivations and diagrams.",
        image: "/materials/advanced-io-lecture-01.png",
        imageAlt: "Cover of the first Advanced Industrial Organization study note",
        href: "/materials/advanced-io-lecture-01.pdf",
        links: [
          { label: "Lecture 1 · Firms & consumers", href: "/materials/advanced-io-lecture-01.pdf" },
          { label: "Lecture 2 · Static competition", href: "/materials/advanced-io-lecture-02.pdf" },
          { label: "Lecture 3 · Dynamic competition", href: "/materials/advanced-io-lecture-03.pdf" },
          { label: "Lecture 4 · Product differentiation", href: "/materials/advanced-io-lecture-04.pdf" },
          { label: "Lecture 5 · Cartels & tacit collusion", href: "/materials/advanced-io-lecture-05.pdf" },
        ],
        imageWidth: 849,
        imageHeight: 1200,
      },
      {
        label: "ECON3121 · Midterm Review · Spring 2025",
        title: "Midterm Review for Introductory Econometrics",
        description:
          "These are the materials I compiled and used to teach the midterm review session for ECON3121. The slides consolidate the central concepts, equations, and empirical intuition students needed for the first half of the course.",
        image: "/materials/econometrics-midterm.png",
        imageAlt: "Cover slide for the ECON3121 midterm review",
        href: "https://drive.google.com/file/d/1_1_FkNhwZai4Nu22oMPqKo0Mff7r8pyC/view",
      },
      {
        label: "ECON3121 · Final Review · Spring 2025",
        title: "Final Review for Introductory Econometrics",
        description:
          "I also compiled and taught the final review in the same semester. This companion deck brings together the later course topics and provides a structured route through the material before the final examination.",
        image: "/materials/econometrics-final.png",
        imageAlt: "Cover slide for the ECON3121 final review",
        href: "https://drive.google.com/file/d/1NCFK4npkOHnfPF6ukA1ZnRKrnfTUiv2n/view",
      },
    ],
  },
];

const codeSamples = [
  {
    name: "event_study_demo.do",
    kind: "Stata · synthetic panel",
  },
  {
    name: "validation_metrics.py",
    kind: "Python · text-data validation",
  },
  {
    name: "synthetic_validation.csv",
    kind: "Data · synthetic example",
  },
  {
    name: "README.md",
    kind: "Documentation",
  },
];

const CODE_REPO_URL =
  "https://github.com/VictorChen2004/VictorChen2004.github.io/blob/main/public/code";

type ExperienceItem = {
  dates: string;
  title: string;
  role: string;
  organization: string;
  location?: string;
  materialNote?: string;
  courses?: { name: string; action: string; href: string }[];
  details: string[];
};

type ExperienceGroup = {
  title: string;
  intro: string;
  items: ExperienceItem[];
};

const experienceGroups: ExperienceGroup[] = [
  {
    title: "Teaching & Mentorship",
    intro:
      "Teaching is where I turn technical material into explanations, exercises, and conversations that other students can genuinely use.",
    items: [
      {
        dates: "Sep 2024–present",
        title: "Teaching Assistant in SME",
        role:
          "Microeconomics · Financial Management · Econometrics · Machine Learning",
        organization:
          "School of Management and Economics, CUHK-Shenzhen",
        materialNote:
          "Selected Econometrics review materials are available in the Materials section. Other teaching materials, including Machine Learning, can be shared upon request.",
        courses: [
          {
            name: "Microeconomics",
            action: "Available upon request",
            href: "mailto:xuchengchen@link.cuhk.edu.cn?subject=Microeconomics%20teaching%20materials%20request",
          },
          {
            name: "Financial Management",
            action: "Available upon request",
            href: "mailto:xuchengchen@link.cuhk.edu.cn?subject=Financial%20Management%20teaching%20materials%20request",
          },
          {
            name: "Econometrics",
            action: "See materials below",
            href: "/materials/",
          },
          {
            name: "Machine Learning",
            action: "Available upon request",
            href: "mailto:xuchengchen@link.cuhk.edu.cn?subject=Machine%20Learning%20teaching%20materials%20request",
          },
        ],
        details: [
          "Held 110+ office hours, answered 600+ student questions, and graded 300+ assignments.",
          "Led 40+ tutorials supported by more than 700 pages of LaTeX slides; taught data analysis in Excel and helped compile Econometrics lecture materials throughout the semester.",
          "Produced supplementary financial-concept video lectures that reached more than 3,000 viewers nationwide.",
          "Led weekly Microeconomics tutorials for as many as 85 students and was recognized by peers as a popular and effective Undergraduate Student Teaching Fellow.",
        ],
      },
      {
        dates: "Jan 2025–Feb 2026",
        title: "Academic Mentor & Student Lecturer in SME",
        role:
          "Academic Advisory Programme · Winter Camp for High School Students",
        organization:
          "School of Management and Economics, CUHK-Shenzhen",
        details: [
          "Served in the mentor group for 100+ first-year students and contributed to establishing a new advisory programme for Economics majors.",
          "Held Academic Advisory meetings on exchange applications, academic writing, and course selection.",
          "Provided one-to-one guidance, collected student feedback on course design, and helped support the establishment of two new courses.",
        ],
      },
    ],
  },
  {
    title: "Academic Leadership & Communication",
    intro:
      "Beyond the classroom, I organize academic communities and translate economic research for wider student audiences.",
    items: [
      {
        dates: "Mar 2024–present",
        title: "Economics Club Vice President & Head of Academic Department",
        role: "CUHK-Shenzhen Economics Club",
        organization: "School of Management and Economics",
        details: [
          "Organized large-scale Microeconomics and Econometrics review sessions across three semesters, including an English-language Microeconomics lecture attended by 400+ local and international students.",
          "Designed and delivered 120+ LaTeX slides for an Econometrics session, supplementing core materials and introducing foundational Stata commands.",
          "Coordinated more than 10 paper-reading seminars and presented analytical commentary on influential research, including Angrist’s 1996 instrumental-variables paper.",
        ],
      },
      {
        dates: "Sep 2023–present",
        title: "SME News Editor & Student Reporter",
        role: "CUHK-Shenzhen SME News",
        organization: "School of Management and Economics",
        details: [
          "Reported on Open Day forums, faculty interviews, alumni profiles, and other key SME events from an economic perspective.",
          "Coordinated with professors and academic departments to present research and teaching philosophies accurately and accessibly.",
          "Interviewed scholars working in behavioral and development economics and translated their academic ideas into engaging stories for student readers.",
        ],
      },
    ],
  },
  {
    title: "Debate & Campus Leadership",
    intro:
      "Debate and student leadership have trained me to communicate under pressure, listen across perspectives, and take responsibility for a community.",
    items: [
      {
        dates: "Oct 2023–present",
        title: "Selected Member for CUHK-Shenzhen English Debate Team",
        role: "CUHK-Shenzhen English Debate Team",
        organization: "British Parliamentary Debate",
        details: [
          "Represented CUHK-Shenzhen in intercollegiate BP-format tournaments on public policy, political economy, and business issues.",
          "Reached the semifinal of the 2023 Novice Debate Challenge and was selected as an official team member; placed first in group at the 2024 Macau Debate Open.",
          "At the 2025 Greater Bay Area Novice Championship, reached the semifinal, placed first in group, and received 4th Best Speaker in the Open Group.",
          "Placed first in group at the 2025 Guangdong Debate Challenge on motions involving company structure, startups and SMEs, monetary policy, and tariffs.",
        ],
      },
      {
        dates: "Aug 2023 & Aug 2025",
        title:
          "Representative, Mentor & Class Leader for CUHK-Shenzhen Freshmen",
        role: "Freshman Orientation & Peer Mentorship",
        organization: "Office of Student Affairs, CUHK-Shenzhen",
        details: [
          "Selected through competitive English assessments as the official student representative in both 2023 and 2025.",
          "Delivered English keynote speeches to more than 600 participants in 2023 and 800 in 2025, with coverage in official university media.",
          "Led a cohort of 30 first-year students through academic and campus orientation and served as a bilingual liaison among students, instructors, and administrators.",
        ],
      },
      {
        dates: "Sep 2023–present",
        title: "First Lesson Host & Committee Member at Ling College",
        role: "Residential College Community",
        organization: "CUHK-Shenzhen",
        details: [
          "Hosted the college-wide First Lesson and welcomed the residential community at the beginning of the academic year.",
          "Organize student events and peer-support initiatives, including the Studying for 21 Days programme designed to encourage perseverance and durable study habits.",
        ],
      },
    ],
  },
];

const honors = [
  {
    year: "2026",
    title: "GAAC 2026 Conference Acceptance",
    displayTitle: "GBA AI Alliance Conference (Paper Acceptance for Robust Trust with Multiple Advisers)",
    paperTitle: "Robust Trust with Multiple Advisers",
    detail:
      "Robust Trust with Multiple Advisers · GBA AI Alliance Conference",
  },
  {
    year: "2026",
    title: "2nd China Education Economics Seminar Acceptance",
    displayTitle: "2nd China Education Economics Seminar (Paper Acceptance for Factory Parents, Classroom Outcomes)",
    paperTitle: "Factory Parents, Classroom Outcomes",
    detail:
      "Factory Parents, Classroom Outcomes · 2nd China Education Economics Seminar",
  },
  {
    year: "2026",
    title: "UC Berkeley TSWI Research Grant",
    displayTitle: "UC Berkeley TSWI Research Grant",
    detail: "University of California, Berkeley",
  },
  {
    year: "2026",
    title: "Ling College Self-Strength Award",
    displayTitle: "Ling College Self-Strength Award",
    detail: "Ling College, CUHK-Shenzhen",
  },
  {
    year: "2026",
    title: "32nd Undergraduate Research Award",
    displayTitle: "32nd Undergraduate Research Award",
    detail: "CUHK-Shenzhen",
  },
  {
    year: "2026",
    title: "31st Undergraduate Research Award",
    displayTitle: "31st Undergraduate Research Award",
    detail: "CUHK-Shenzhen",
  },
  {
    year: "2026",
    title: "30th Undergraduate Research Award",
    displayTitle: "30th Undergraduate Research Award",
    detail: "CUHK-Shenzhen",
  },
  {
    year: "2026",
    title: "Ling College Leadership Scholarships Award",
    displayTitle: "Ling College Leadership Scholarship",
    detail: "Ling College, CUHK-Shenzhen",
  },
  {
    year: "2025",
    title: "China National Scholarship",
    displayTitle: "China National Scholarship",
    translation: {
      title: "国家奖学金",
      lang: "zh-Hans",
      note: "the highest national scholarship for undergraduates in China",
    },
    detail: "Highest national honor for undergraduates in China",
  },
  {
    year: "2025",
    title: "Excellent Student Award",
    displayTitle: "University Excellent Student Award (the university’s highest student award)",
    detail: "CUHK-Shenzhen · University Honors",
  },
  {
    year: "2025",
    title: "29th Undergraduate Research Award",
    displayTitle: "29th Undergraduate Research Award",
    detail: "CUHK-Shenzhen",
  },
  {
    year: "2025",
    title: "Curiosity Research Award",
    displayTitle: "Curiosity Research Award",
    detail: "CUHK-Shenzhen",
  },
  {
    year: "2025",
    title: "Best Paper — Cambridge Summer Research Programme",
    displayTitle: "Best Paper in Cambridge Summer Research Programme (for Beyond Patents: R&D, Capital, and the Productivity Puzzle)",
    paperTitle: "Beyond Patents: R&D, Capital, and the Productivity Puzzle",
    singleLineOnDesktop: true,
    detail:
      "Awarded for Beyond Patents: R&D, Capital, and the Productivity Puzzle",
  },
  {
    year: "2025",
    title: "4th Best Speaker & Semifinalist in BP Debate",
    displayTitle: "Greater Bay Area Novice Championship (4th Best Speaker & Semifinalist in the Open Group)",
    detail: "Greater Bay Area Novice Championship · Open Group",
  },
  {
    year: "2025",
    title: "Ling College Volunteer Scholarships Award",
    displayTitle: "Ling College Volunteer Scholarship",
    detail: "Ling College, CUHK-Shenzhen",
  },
  {
    year: "2025",
    title: "SME News Annual Hot Search Award",
    displayTitle: "SME News Annual Hot Search Award",
    detail: "CUHK-Shenzhen · Annual recognition",
  },
  {
    year: "2025",
    title: "Lakeside Magazine Person of the Year",
    displayTitle: "Lakeside Magazine Person of the Year",
    detail: "Annual student profile recognition",
  },
  {
    year: "2024",
    title: "Second Prize in Mathematical Modeling",
    displayTitle: "Guangdong Contemporary Undergraduate Mathematical Contest in Modeling (Second Prize)",
    detail: "Guangdong Contemporary Undergraduate Mathematical Contest in Modeling",
  },
  {
    year: "2023–present",
    title: "SME Top-2% Academic Performance Scholarship",
    displayTitle: "SME Top-2% Academic Performance Scholarship",
    annualDisplayTitle: {
      year: "2026",
      title: "SME Top-0.5% Academic Performance Scholarship",
    },
    detail: "CUHK-Shenzhen · Awarded every academic year",
  },
  {
    year: "2023–present",
    title: "Dean’s List for Academic Excellence",
    displayTitle: "Dean’s List for Academic Excellence",
    detail: "CUHK-Shenzhen · Awarded every academic year",
  },
  {
    year: "2023–2026",
    title: "Ling Inspirational & Bowen II Scholarships",
    displayTitle: "Ling College Inspirational & Bowen II Scholarships",
    detail: "Ling College · Multi-year scholarship support",
  },
];

// Bound ongoing entries to the verified record year, not the visitor's date.
const honorsRecordYear = 2026;
const firstDisplayedHonorsYear = 2024;
const yearlyHonors = honors.flatMap((honor) => {
  const [start, end = start] = honor.year.split("–");
  const firstYear = Number(start);
  const lastYear = end === "present" ? honorsRecordYear : Number(end);

  return Array.from({ length: lastYear - firstYear + 1 }, (_, index) => ({
    ...honor,
    year: String(firstYear + index),
    displayTitle:
      honor.annualDisplayTitle?.year === String(firstYear + index)
        ? honor.annualDisplayTitle.title
        : honor.displayTitle,
  }));
}).filter((honor) => Number(honor.year) >= firstDisplayedHonorsYear);

const honorsByYear = [...new Set(yearlyHonors.map((honor) => honor.year))]
  .sort((a, b) => Number(b) - Number(a))
  .map((year) => ({
    year,
    items: yearlyHonors.filter((honor) => honor.year === year),
  }));

const courseworkGroups = [
  {
    title: "Economics",
    courses: [
      "Intermediate & Advanced (PhD-level) Microeconomics",
      "Advanced Macroeconomics (Full marks in midterm exam)",
      "Game Theory",
      "Intermediate & Advanced (PhD-level) Econometrics",
    ],
  },
  {
    title: "Programming & Research Methods",
    courses: [
      "Quantitative Methods for Policy Evaluation",
      "Advanced Methods for Empirical Research (PhD-level)",
      "Programming (Python)",
      "Machine Learning (4/258 in total grades)",
    ],
  },
  {
    title: "Other Economics",
    courses: [
      "China Economics",
      "Advanced (PhD-level) Political Economics",
      "Industrial Organization (PhD-level)",
      "Gender Study",
      "Study of Logics",
      "Intro to Sociology",
    ],
  },
  {
    title: "Mathematics & Statistics",
    courses: [
      "Calculus (Top 10 in Calculus Ⅱ –Multiple Calculus)",
      "Linear Algebra (Full marks in final exam)",
      "Optimization (13/358 in midterm exam and 96/100 in final exam)",
      "Ordinary Differential Equations",
      "Real Analysis",
      "Probability Theory",
      "Theory of Statistics",
      "Time Series",
    ],
  },
];

const personSchema = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Victor Xucheng Chen",
  alternateName: ["Victor Chen", "Xucheng Chen", "Chen Xucheng", "陈绪成"],
  url: SITE_URL,
  mainEntityOfPage: { "@id": `${SITE_URL}/#profile` },
  image: `${SITE_URL}/victor-xucheng-chen-portrait-2026-12.jpg`,
  email: "mailto:xuchengchen@link.cuhk.edu.cn",
  jobTitle: "Economics Researcher and Student",
  description:
    "Victor Xucheng Chen, also known as Victor Chen and Xucheng Chen, is an Economics Science student and undergraduate researcher at CUHK-Shenzhen.",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "The Chinese University of Hong Kong, Shenzhen",
    alternateName: "CUHK-Shenzhen",
    url: "https://www.cuhk.edu.cn/en",
  },
  knowsAbout: [
    "Applied Microeconomics",
    "Applied Macroeconomics",
    "Labor Economics",
    "Development Economics",
    "Gender Economics",
    "Political Economy",
    "Economics of Education",
    "Financial Economics",
    "Decision Theory",
    "Robust Decision Making",
    "Generative AI and Organizations",
    "Machine Learning",
  ],
  award: honors.flatMap((honor) => {
    const [start, end = start] = honor.year.split("–");
    const lastYear = end === "present" ? honorsRecordYear : Number(end);
    if (lastYear < firstDisplayedHonorsYear) return [];
    if (honor.annualDisplayTitle) {
      return yearlyHonors
        .filter(({ title }) => title === honor.title)
        .map(({ displayTitle, year }) => `${displayTitle} (${year})`);
    }
    const label = honor.translation
      ? `${honor.displayTitle} ${honor.translation.title}`
      : honor.displayTitle;
    const visibleStart = Math.max(Number(start), firstDisplayedHonorsYear);
    const visiblePeriod = visibleStart === Number(start) ? honor.year : `${visibleStart}–${end}`;
    return `${label} (${visiblePeriod})`;
  }),
  sameAs: [
    "https://github.com/VictorChen2004",
    "https://sites.google.com/view/xuchengchen/",
  ],
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Victor Xucheng Chen",
      alternateName: ["Victor Chen", "Xucheng Chen"],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: "Victor Xucheng Chen — Academic Profile",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    personSchema,
  ],
};

export function HomeIntroduction() {
  return (
    <>
    <p className="opportunity-note">
      <strong>Fall 2027</strong>
      <span>
        I will join Harvard University as a predoctoral fellow and work on my
        supervisor’s research project at MIT and the University of Chicago.
      </span>
    </p>
    <section className="about-hero" id="about" aria-labelledby="hero-title">
      <div className="about-hero-inner">
        <aside className="about-profile" aria-label="Academic profile summary">
          <div className="profile-portrait">
            <Image
              className="profile-photo"
              src="/victor-xucheng-chen-portrait-2026-12.jpg"
              alt="Portrait of Victor Xucheng Chen"
              width="1168"
              height="1460"
              sizes="(max-width: 620px) 150px, (max-width: 900px) 200px, 320px"
              priority
            />
            <p className="profile-name">Victor Xucheng Chen</p>
            <p className="profile-name-detail">
              <span lang="zh-Hans">陈绪成</span>（he/him/his）
            </p>
          </div>
          <div className="profile-summary">
            <p className="profile-label">Economics Science</p>
            <p className="profile-affiliation">
              <span>School of Management and Economics</span>
              <span>The Chinese University of Hong Kong, Shenzhen</span>
            </p>
            <div className="profile-actions">
              <a
                className="button button-primary"
                href="/cv/xucheng-chen-cv-public-v2027-01-02.pdf?v=ura32"
                target="_blank"
                rel="noreferrer"
              >
                Available Public CV <span aria-hidden="true">↗</span>
              </a>
              <span className="cv-version">Public CV · v2027-01-02</span>
            </div>
          </div>
        </aside>

        <div className="about-narrative">
          <p className="about-kicker">
            About
          </p>
          <h1 id="hero-title">Nice to meet you here!</h1>
          <div className="about-intro">
            <p>
              Hi, everyone! My name is <strong>Victor Xucheng Chen</strong>,
              also known as <strong>Victor Chen</strong> ({" "}
              <span lang="zh-Hans">陈绪成</span> in Chinese). I am currently
              studying <strong>Economics Science</strong> at the School of
              Management and Economics (SME), The Chinese University of Hong Kong,
              Shenzhen.
            </p>
            <p className="about-visits">
              I also attended summer school at the{" "}
              <span className="about-institution">London School of Economics and Political Science</span>{" "}
              in 2024, did summer research at the{" "}
              <span className="about-institution">University of Cambridge</span> in 2025,
              and spent the spring 2026 semester at the{" "}
              <span className="about-institution">University of California, Berkeley</span>{" "}
              as an exchange student.
            </p>
            <p className="about-predoc">
              I received offers for predoctoral research positions from the{" "}
              <span className="about-institution">University of California, Berkeley</span>, the{" "}
              <span className="about-institution">University of Chicago</span>,{" "}
              <span className="about-institution">Stanford University</span>, the{" "}
              <span className="about-institution">Massachusetts Institute of Technology (MIT)</span>,{" "}
              <span className="about-institution">Yale University</span>, and{" "}
              <span className="about-institution">Harvard University</span>.
              I’m grateful to each team for their time and for the confidence
              they placed in me. I ultimately chose to join Harvard.
            </p>
          </div>
          <div className="about-body">
            <p>
              My research interests currently lie in{" "}
              <strong>applied microeconomics</strong> and{" "}
              <strong>applied macroeconomics</strong>, with particular
              curiosity toward <strong>labor economics</strong>,{" "}
              <strong>development economics</strong>,{" "}
              <strong>gender economics</strong>,{" "}
              <strong>political economy</strong>,{" "}
              <strong>educational economics</strong>, and{" "}
              <strong>financial economics</strong>. However, I keep an open
              mind — I do not rule out the possibility of pursuing other
              topics, and I am still actively exploring where my long-term
              intellectual home will be.
            </p>
            <p>
              Finally, every scholar, mentor, and collaborator mentioned on
              this website is someone I deeply respect and admire. I am
              sincerely grateful for their guidance and encouragement along
              my journey. I would also like to express my heartfelt
              appreciation to my parents, family, and friends for their
              constant support and care — none of this would be possible
              without them.
            </p>
          </div>
          <nav className="page-directory" aria-label="Explore the website">
            <p>
              Please click <Link href="/research/">Research</Link> for papers and RA
              projects, <Link href="/experience/">Experience</Link> for teaching,
              leadership, and service, or <Link href="/materials/">Materials</Link>{" "}
              for presentations, course notes, and code.
            </p>
          </nav>
        </div>
      </div>
    </section>

    </>
  );
}

export function AcademicProfileSection() {
  return (
    <section className="academic-profile" id="academic-profile" aria-label="Research interests and academic preparation">
      <div className="academic-profile-inner">
      <section className="research-interests" aria-labelledby="research-interests-title">
        <div className="research-interests-inner">
        <h2 id="research-interests-title">Research interests</h2>
        <ul>
          <li>Applied Microeconomics</li>
          <li>Applied Macroeconomics</li>
          <li>Labor Economics</li>
          <li>Development Economics</li>
          <li>Gender Economics</li>
          <li>Political Economy</li>
          <li>Educational Economics</li>
          <li>Financial Economics</li>
        </ul>
        </div>
      </section>

      <section className="coursework-section" aria-labelledby="coursework-title">
        <header className="coursework-heading">
          <h2 id="coursework-title">Selected Coursework &amp; Skills</h2>
          <p className="coursework-performance">
            I earned a 4.0/4.0 in all major courses.
          </p>
        </header>
        <div className="coursework-grid">
          {courseworkGroups.map((group) => (
            <article className="coursework-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.courses.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      <aside className="skills-band" aria-label="Research skills, languages, and interests">
        <div className="toolkit-block">
          <h3>Research toolkit</h3>
          <ul className="toolkit-list">
            <li>Python (NumPy, Pandas, Matplotlib)</li>
            <li>Microsoft Office · LaTeX</li>
            <li>Stata · R · EViews · MATLAB · Jupyter</li>
            <li>Web Scraping · Machine Learning</li>
            <li>NLP · Speech Recognition</li>
          </ul>
        </div>
        <div>
          <h3>Languages</h3>
          <ul className="language-list">
            <li>Mandarin Chinese</li>
            <li>English (full professional proficiency)</li>
            <li>French (working language for the Congo project)</li>
          </ul>
        </div>
        <div>
          <h3>Other interests</h3>
          <ul className="interest-list">
            <li>Writing (city-level first prize)</li>
            <li>English &amp; Mandarin Debate · Badminton</li>
            <li>Feminist &amp; Existentialist Philosophy</li>
          </ul>
        </div>
      </aside>
      </section>
      </div>
    </section>
  );
}

export function ResearchSection() {
  return (
    <section className="research-section" id="research">
      <div className="research-section-inner">
        <header className="research-heading">
          <h1>Research</h1>
        </header>

        <div className="research-groups">
          {researchGroups.map((group, index) => (
            <details
              className={`research-group research-group-${group.tone}`}
              key={group.title}
            >
              <summary className="research-group-heading">
                <h2 className="research-group-title">
                  <span className="research-group-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{group.title}</span>
                </h2>
              </summary>
              <div className="research-list">
                {group.projects.map((project) => (
                  <article className="research-card paper-card" key={project.title}>
                    <div className="research-card-copy">
                      <h3>{project.title}</h3>
                      <div className="research-meta">
                        <p className="paper-location">{project.location}</p>
                        {project.collaborators && (
                          <p className="research-advisor">
                            {project.collaborators}
                          </p>
                        )}
                        {project.note && (
                          <p className="research-note">{project.note}</p>
                        )}
                      </div>
                      <p className="research-highlight">{project.highlight}</p>
                      {(project.details || project.href) && (
                        <div className="project-actions">
                          {project.details && (
                            <details className="project-details">
                              <summary className="project-details-toggle">
                                <span className="project-details-icon" aria-hidden="true" />
                                <span>View details</span>
                              </summary>
                              <div className="project-details-content">
                                <ul>
                                  {project.details.map((detail) => (
                                    <li key={detail}>{detail}</li>
                                  ))}
                                </ul>
                              </div>
                            </details>
                          )}
                          {project.href && (
                            <a
                              className="text-link"
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span className="text-link-icon" aria-hidden="true">+</span>
                              <span className="text-link-label">{project.linkLabel}</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </details>
          ))}
          <details className="research-group research-group-olive">
            <summary className="research-group-heading">
              <h2 className="research-group-title">
                <span className="research-group-index" aria-hidden="true">04</span>
                <span>RA Experience</span>
              </h2>
            </summary>
            <div className="research-list research-assistant-list">
              <div className="timeline">
                {researchAssistantExperience.map((item) => (
                  <article className="research-card" key={item.title}>
                    <div className="research-card-side">
                      <p className="research-year">{item.dates}</p>
                      <p className="research-side-location">{item.location}</p>
                    </div>
                    <div className="research-card-copy">
                      <h3>{item.title}</h3>
                      <div className="research-meta">
                        <p className="research-supervisor">
                          {item.organization}
                        </p>
                      </div>
                      <p className="research-highlight">{item.highlight}</p>
                      <details className="project-details">
                        <summary className="project-details-toggle">
                          <span className="project-details-icon" aria-hidden="true" />
                          <span>View details</span>
                        </summary>
                        <div className="project-details-content">
                          <ul>
                            {item.details.map((detail) => (
                              <li key={detail}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                      </details>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function renderHonorText(text: string) {
  return text.split(/(\bhighest\b|\bTop-0\.5%)/gi).map((part, index) =>
    index % 2 === 1
      ? <span className="honor-award-emphasis" key={index}>{part}</span>
      : part,
  );
}

export function HonorsSection() {
  return (
    <section className="honors-section" id="honors" aria-labelledby="honors-title">
      <header className="honors-heading">
        <p className="eyebrow">Selected recognition</p>
        <h2 id="honors-title">Honors &amp; Awards</h2>
      </header>
      <div className="honors-years">
        {honorsByYear.map((group, index) => (
          <section
            className="honor-year-group"
            key={group.year}
            aria-labelledby={`honor-year-${index}`}
          >
            <h3 id={`honor-year-${index}`}>{group.year}:</h3>
            <ul className="honor-year-list">
              {group.items.map((honor) => (
                <li
                  className={honor.singleLineOnDesktop ? "honor-row honor-row-single-line" : "honor-row"}
                  key={honor.title}
                >
                  <h4>
                    {honor.translation ? (
                      <>
                        {honor.displayTitle}{" "}
                        <span lang={honor.translation.lang}>{honor.translation.title}</span>{" "}
                        ({renderHonorText(honor.translation.note)})
                      </>
                    ) : honor.paperTitle ? (
                      honor.displayTitle.split(honor.paperTitle).flatMap((part, index) =>
                        index === 0
                          ? [part]
                          : [
                              <span className="honor-award-emphasis" key={index}>{honor.paperTitle}</span>,
                              part,
                            ],
                      )
                    ) : renderHonorText(honor.displayTitle)}
                  </h4>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-inner">
        <header className="experience-heading">
          <div>
            <p className="eyebrow">Teaching · Leadership · Service</p>
            <h1>Experience</h1>
          </div>
          <div className="experience-stats" aria-label="Experience highlights">
            <div><strong>110+</strong><span>office hours</span></div>
            <div><strong>40+</strong><span>tutorials led</span></div>
            <div><strong>700+</strong><span>pages of teaching slides</span></div>
            <div><strong>3,000+</strong><span>video-lecture viewers</span></div>
          </div>
        </header>

        <div className="experience-groups research-groups">
          {experienceGroups.map((group, index) => (
            <details className="experience-group research-group" key={group.title}>
              <summary className="research-group-heading">
                <h2 className="research-group-title">
                  <span className="research-group-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{group.title}</span>
                </h2>
              </summary>
              <div className="experience-list">
                {group.items.map((item) => (
                  <article className="experience-card" key={item.title}>
                    <div className="experience-card-side">
                      <p>{item.dates}</p>
                      <span>
                        {"location" in item
                          ? item.location
                          : "Shenzhen, China"}
                      </span>
                    </div>
                    <div className="experience-card-copy">
                      <p className="experience-role">{item.role}</p>
                      <h3>{item.title}</h3>
                      <p className="experience-organization">
                        {item.organization}
                      </p>
                      {item.courses && (
                        <div className="teaching-materials">
                          <p>{item.materialNote}</p>
                          <div className="course-buttons">
                            {item.courses.map((course) => (
                              <a href={course.href} key={course.name}>
                                <strong>{course.name}</strong>
                                <span>{course.action} ↗</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                      <ul>
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}

export function MaterialsSection() {
  return (
    <section className="materials-section" id="materials">
      <div className="materials-inner">
        <header className="research-heading">
          <h1>Materials</h1>
        </header>

        <div className="material-sections research-groups">
          {materialSections.map((section, index) => (
            <details className="material-section research-group" key={section.title}>
              <summary className="research-group-heading">
                <h2 className="research-group-title">
                  <span className="research-group-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </h2>
              </summary>
              <div className="material-features">
                {section.items.map((material) => (
                  <article className="material-feature" key={material.title}>
                    <a
                      className="material-preview"
                      href={material.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${material.title}`}
                    >
                      <Image
                        src={material.image}
                        alt={material.imageAlt}
                        width={material.imageWidth ?? 1024}
                        height={material.imageHeight ?? 768}
                        sizes="(max-width: 900px) 90vw, 47vw"
                      />
                      <span>Open full material ↗</span>
                    </a>
                    <div className="material-copy">
                      <p className="material-label">{material.label}</p>
                      <h3>{material.title}</h3>
                      <p>{material.description}</p>
                      <div className="material-links">
                        {(material.links ?? [{ label: "Open material", href: material.href }]).map((link) => (
                          <a
                            className="material-link"
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            key={link.href}
                          >
                            {link.label} <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </details>
          ))}
          <details className="material-section research-group">
            <summary className="research-group-heading">
              <h2 className="research-group-title">
                <span className="research-group-index" aria-hidden="true">04</span>
                <span>Code &amp; Data</span>
              </h2>
            </summary>
            <div className="material-features">
              <article className="material-feature code-feature">
                <a
                  className="code-cover"
                  href={`${CODE_REPO_URL}/README.md`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open the coding examples guide on GitHub"
                >
                  <span>UC Berkeley · 2026</span>
                  <strong>Predoc Coding Task</strong>
                  <span>Stata / Python / Synthetic data</span>
                  <span className="code-cover-action">Open the guide ↗</span>
                </a>
                <div className="material-copy code-collection-copy">
                  <p className="material-label">2026 · UC Berkeley</p>
                  <h3>Predoc Coding Task: Selected Examples</h3>
                  <p>
                    Adapted from the data task for Prof. Ulrike Malmendier’s
                    Junior/Assistant Specialist application. I share these
                    short Stata and Python examples as a reference for
                    students preparing similar research coding tasks. They
                    use synthetic inputs and are not my original submission
                    or an answer key; the supplied data and full assessment
                    package are not posted here.
                  </p>
                  <ol className="code-collection-files">
                    {codeSamples.map((sample) => (
                      <li key={sample.name}>
                        <a
                          href={`${CODE_REPO_URL}/${sample.name}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${sample.name} on GitHub`}
                        >
                          <span>
                            <strong>{sample.name}</strong>
                            <small>{sample.kind}</small>
                          </span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-label="Contact">
      <p className="contact-invitation">
        If you have any questions about my work or suggestions for me,
        I would be delighted to hear from you.
      </p>
      <p className="contact-email-line">
        <span>You can reach me via email at:</span>
        <a className="contact-email" href="mailto:xuchengchen@link.cuhk.edu.cn">
          xuchengchen@link.cuhk.edu.cn
        </a>
      </p>
    </section>
  );
}


