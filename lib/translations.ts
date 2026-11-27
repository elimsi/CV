// All user-facing copy lives here. Components never hardcode text.
export type Lang = "en" | "fr";

// ── Quick-update Security & CTF Profile Config ───────────────────────
// Update your HTB / CTF usernames or team name here anytime and it
// propagates across /portfolio/ctf, /portfolio/htb, and /contact.
export const securityProfile = {
  handle: "@elimsi",
  htbUsername: "elimsi",
  ctfUsername: "elimsi",
  teamName: "ESITH · @elimsi",
} as const;

// ── Translation shape ────────────────────────────────────────────────

interface PortfolioRow { pre: string; cat: string; sub: string }

interface ProjectItem {
  title: string;
  desc: string;
  tags: string[];
  status?: "completed" | "inProgress" | "comingSoon";
  progressBadge?: string;
  team?: boolean;
  report?: string;
  slides?: string;
}

interface CtfEntry {
  title: string; xp: string; desc: string; tags: string[];
  performance?: { rank: string; solved: string; score: string; team: string; };
  categories?: string[];
  extendedDesc?: string;
  highlights?: string[];
}

interface HackathonEntry {
  badge: string; title: string; date: string; desc: string;
  quote?: string; team?: string; organizer?: string; tags: string[];
  status?: "completed" | "inPrep";
}

interface CertEntry { title: string; issuer: string; date?: string; tags: string[] }

interface EducationEntry {
  period: string;
  degree: string;
  school: string;
  badge: string;
  desc: string;
  tags: string[];
  logo?: string;
}

interface LabEntry {
  machine: string;
  difficulty: string;
  tags: string[];
  writeup?: string;
  writeupLabel?: string;
  description: string;
  image?: string;
}

export interface Translation {
  home: {
    title: string; subtitle: string; hud: string;
    aboutLabel: string; portfolioLabel: string; contactLabel: string;
    fastTrackLabel: string;
    fastCv: string; fastProjects: string; fastInternships: string; fastQuest: string;
    catPrompt: string; catSecret: string; catBubbles: string[];
  };
  loading: { label: string; skip: string };
  nav: {
    navigate: string; home: string; about: string; portfolio: string;
    projects: string; internships: string;
    ctf: string; labs: string; contact: string; replay: string;
    dark: string; light: string; sfxOn: string; sfxOff: string;
  };
  about: {
    badgeProfile: string; badgeLvl: string; badgeClass: string;
    badgeGuild: string; bubble: string; name: string;
    lvl: string; age: string; clazz: string; guild: string;
    titleLabel: string; titleVal: string;
    statusLabel: string; statusVal: string;
    clazzVal: string; guildVal: string;
    currentQuest: string; questText: string;
    guildAffiliation: string; schoolName: string; schoolProg: string;
    downloadCV: string; postQuestCta: string;
    educationTitle: string;
    educationSub: string;
    education: EducationEntry[];
    skillsTitle: string;
    skillsSub: string;
    skills: Array<{ title: string; items: string[] }>;
  };
  portfolio: {
    questLog: string; selectCategory: string;
    rows: {
      projects: PortfolioRow; internships: PortfolioRow; ctf: PortfolioRow;
      hackathons: PortfolioRow; certificates: PortfolioRow; htb: PortfolioRow;
    };
  };
  projects: {
    title: string; teamProject: string;
    categories: { academic: string; personal: string };
    items: {
      othello: ProjectItem;
      pathfinding: ProjectItem;
      battery_reliability: ProjectItem;
      survey_cih: ProjectItem;
      factory_ics: ProjectItem;
    };
  };
  internships: {
    title: string; sub: string; projectsHdr: string; handsOnLab: string;
    cegedim2026: {
      title: string; role: string; desc: string; tags: string[];
      adLab: { title: string; writeup: string };
      rag: { title: string; desc: string };
    };
    neomotors: {
      title: string; role: string; desc: string; tags: string[];
      procurement: { title: string; desc: string };
    };
    talend: {
      title: string; role: string; desc: string; tags: string[];
      batch: { title: string; desc: string };
    };
  };
  ctf: {
    title: string; sub: string;
    performanceTitle: string;
    categoriesTitle: string;
    handleNotice: string;
    cyberApocalypse: CtfEntry;
    inpt: CtfEntry;
    adDefense: CtfEntry;
  };
  hackathons: {
    title: string; sub: string;
    actinspace: HackathonEntry;
    hackdays: HackathonEntry;
    upcoming: HackathonEntry;
  };
  certificates: {
    title: string;
    datacamp: CertEntry;
    apiSecurity: CertEntry;
    esith: CertEntry;
    locked: string;
    comingSoon: string;
  };
  htb: {
    title: string; sub: string; machine: string;
    difficulty: string; viewWriteup: string; locked: string;
    tabs: { htb: string; cpts: string; other: string };
    otherDesc: string;
    items: {
      htb: LabEntry[];
      cpts: LabEntry[];
      other: LabEntry[];
    };
  };
  contact: {
    title: string; handle: string; sendRaven: string;
    bubbles: {
      default: string[];
      linkedin: string; github: string; tryhackme: string;
      mail: string; x: string; discord: string;
      ctftime: string; medium: string; spotify: string;
      hackthebox: string; seeYou: string;
    };
    form: {
      badge: string;
      hudLevel: string;
      title: string;
      sub: string;
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      typeLabel: string;
      typeOptions: string[];
      domainLabel: string;
      domainOptions: string[];
      dateLabel: string;
      datePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      submitting: string;
      successTitle: string;
      successBadge: string;
      successMsg: string;
      autoTransmissionTitle: string;
      autoTransmissionSub: string;
      successCta: string;
      errorMsg: string;
    };
  };
  common: {
    back: string; backPortfolio: string; viewRepo: string; viewProject: string;
    viewReport: string; viewSlides: string;
    verifyBadge: string; viewPdf: string;
    writeupSoon: string; githubSoon: string;
    completed: string; upcoming: string; inProgress: string;
    inPrep: string; participated: string;
    noImage: string;
  };
}

// ── Translations data ────────────────────────────────────────────────

export const translations: Record<Lang, Translation> = {
  en: {
    home: {
      title: "ISMAIL EL KHOBZI",
      subtitle: "WALK TO A QUEST FOLDER, CLICK TO MOVE, OR USE FAST-TRACK BELOW",
      hud: "WASD / ARROWS · MOVE\nK · SWORD SLASH\nCLICK DRACO · FIRE EMBER",
      aboutLabel: "About Me",
      portfolioLabel: "Portfolio",
      contactLabel: "Contact Me",
      fastTrackLabel: "RECRUITER FAST-TRACK:",
      fastCv: "CV (PDF)",
      fastProjects: "PROJECTS",
      fastInternships: "INTERNSHIPS",
      fastQuest: "POST PFE QUEST",
      catPrompt: "ROAR! I'M DRACO THE MINI DRAGON! CLICK OR PET ME FOR ISMAIL'S SECRETS!",
      catSecret: "STILL THERE? SECRET UNLOCKED: ISMAIL BLENDS INDUSTRIAL ENGINEERING, MODERN DATA PIPELINES & OFFENSIVE SECURITY!",
      catBubbles: [
        "ROAR! I'M DRACO THE MINI DRAGON! I GUARD ISMAIL'S DATA PIPELINES & REPOS!",
        "*BREATHES PIXEL EMBER*... ISMAIL LOVES CHESS, GUITAR, AND SWIMMING!",
        "*FLAPS WINGS*... MY MASTER IS AN ESITH INDUSTRIAL & DATA ENGINEER!",
        "DRACO HERE! DID YOU KNOW ISMAIL PRUNED OTHELLO AI SEARCH TREES BY 7.5X?",
        "GROWL! I'M THE REAL BOSS HERE. ISMAIL JUST ARCHITECTS dbt LAKEHOUSES FOR ME.",
        "PSST... IN CTF ARENAS AND GITHUB HE GOES BY @ELIMSI!",
      ],
    },
    loading: {
      label: "LOADING WORLD",
      skip: "CLICK ANYWHERE TO SKIP",
    },
    nav: {
      navigate: "NAVIGATE",
      home: "OVERWORLD (HOME)",
      about: "ABOUT & EDUCATION",
      portfolio: "QUEST LOG (HUB)",
      projects: "PROJECTS",
      internships: "INTERNSHIPS",
      ctf: "CTF ARENA",
      labs: "HTB & DATA LABS",
      contact: "RECRUITER QUEST",
      replay: "REPLAY INTRO",
      dark: "DARK MODE",
      light: "LIGHT MODE",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
    },
    about: {
      badgeProfile: "PLAYER PROFILE",
      badgeLvl: "INDUSTRIAL & DATA ENGINEER",
      badgeClass: "CLASS: BUSINESS & DATA MANAGEMENT",
      badgeGuild: "GUILD: ESITH CASABLANCA",
      bubble: "WHO AM I?",
      name: "ISMAIL EL KHOBZI",
      titleLabel: "ROLE",
      titleVal: "INDUSTRIAL & DATA ENGINEER",
      statusLabel: "STATUS",
      statusVal: "FINAL-YEAR PFE CANDIDATE (2027)",
      clazz: "SPECIALIZATION",
      clazzVal: "BUSINESS & DATA MANAGEMENT",
      guild: "GUILD",
      guildVal: "ESITH CASABLANCA",
      lvl: "ROLE",
      age: "STATUS",
      currentQuest: "CURRENT QUEST:",
      questText: "SEEKING AN END-OF-STUDIES INTERNSHIP (PFE 2027) IN DATA ENGINEERING, BUSINESS INTELLIGENCE, AI & PROCESS OPTIMIZATION.",
      guildAffiliation: "ENGINEERING GUILD",
      schoolName: "ÉCOLE SUPÉRIEURE DES INDUSTRIES DU TEXTILE ET DE L'HABILLEMENT (ESITH)",
      schoolProg: "STATE ENGINEER DEGREE · INDUSTRIAL ENGINEERING (BUSINESS & DATA MANAGEMENT)",
      downloadCV: "DOWNLOAD CV (PDF)",
      postQuestCta: "POST A PFE QUEST >",
      educationTitle: "ACADEMIC FOUNDATION & TIMELINE",
      educationSub: "RIGOROUS MATHEMATICAL MODELING (CPGE MP) TO INDUSTRIAL & DATA ENGINEERING (ESITH)",
      education: [
        {
          period: "2024 – 2027",
          degree: "STATE ENGINEER DEGREE (DIPLÔME D'INGÉNIEUR D'ÉTAT) · INDUSTRIAL ENGINEERING",
          school: "ESITH Casablanca · Option Business & Data Management",
          badge: "FINAL YEAR · PFE 2027",
          desc: "Double competency combining Industrial Operations (Supply Chain, Lean Manufacturing, Statistical Reliability, Survey Methodology) with Modern Data Engineering (ETL/ELT, Data Warehousing, BI, Applied ML).",
          tags: ["Industrial Engineering", "Data Science", "Supply Chain", "Lean Six Sigma", "ERP", "Operation Research"],
          logo: "/images/esith.png",
        },
        {
          period: "2020 – 2024",
          degree: "CLASSES PRÉPARATOIRES AUX GRANDES ÉCOLES (CPGE · FILIÈRE MP)",
          school: "CPGE Ibnou Baja · Mathematics, Physics & Computer Science",
          badge: "MP TRACK",
          desc: "Intensive preparatory curriculum in linear algebra, multivariable analysis, probability theory, algorithmic complexity, graph theory (TIPE pathfinding), and mathematical physics.",
          tags: ["CPGE MP", "Advanced Mathematics", "Algorithmic Complexity", "Graph Theory", "Python", "TIPE"],
          logo: "/images/cpge.png",
        },
        {
          period: "2019 – 2020",
          degree: "BACCALAURÉAT SCIENCES MATHÉMATIQUES A",
          school: "Ministry of National Education · Morocco",
          badge: "MENTION BIEN",
          desc: "High-distinction scientific baccalaureate specializing in theoretical mathematics, analytical mechanics, and physical sciences.",
          tags: ["Sciences Maths A", "Mention Bien", "Mathematics", "Physics"],
        },
      ],
      skillsTitle: "SKILLS & TECHNICAL ARSENAL",
      skillsSub: "CLICK A DOMAIN TO INSPECT TOOLS, FRAMEWORKS & METHODOLOGIES",
      skills: [
        {
          title: "DATA ENGINEERING & MODERN ETL PIPELINES",
          items: [
            "dbt (Bronze / Silver / Gold Medallion Architecture)",
            "Talend Open Studio (Batch ETL, tMap Validation)",
            "PostgreSQL & Advanced SQL Modeling",
            "n8n Event-Driven Workflow Automation",
            "REST API Ingestion & Webhook Orchestration",
            "Data Quality, Schema Mapping & Deduplication",
          ],
        },
        {
          title: "BUSINESS INTELLIGENCE & DATA WAREHOUSING",
          items: [
            "Power BI (Executive Dashboards & Storytelling)",
            "Star-Schema & Dimensional Data Warehousing",
            "PowerQuery Multi-Step ETL",
            "DAX Measures & Time-Intelligence KPIs",
            "Customer NPS Framework & Diagnostic Analytics",
            "Production & Commercial Performance Tracking",
          ],
        },
        {
          title: "APPLIED AI, MACHINE LEARNING & STATISTICS",
          items: [
            "Python (pandas, NumPy, scikit-learn, OpenCV)",
            "FastAPI Production ML Microservices",
            "Anomaly Detection (Isolation Forest, Z-Score, SHAP Explainability)",
            "Heuristic Game AI (Minimax, Alpha-Beta Pruning)",
            "Graph Optimization (A*, Dijkstra, BFS)",
            "Inferential Statistics (PCA, Multiple Regression, ANOVA, R, SPSS)",
          ],
        },
        {
          title: "INDUSTRIAL ENGINEERING & OPERATIONS",
          items: [
            "Reliability Engineering & Weibull Modeling (B10 Life, Minitab)",
            "Demand Forecasting, Inventory & Supply Chain Optimization",
            "Production Management, Lean Manufacturing & Industry 4.0",
            "Survey Methodology & Quantitative/Qualitative Consulting",
            "Enterprise Information Systems & ERP Integration",
            "360° Operational & Strategic Digital Marketing",
          ],
        },
        {
          title: "DEVOPS, SYSTEMS & OFFENSIVE SECURITY",
          items: [
            "Docker & Containerized Deployments",
            "Git, GitHub & CI/CD Workflows",
            "Linux CLI, Bash Scripting & System Administration",
            "Active Directory Security & Kerberoasting Analysis",
            "OWASP API Security Top 10 & Web Exploitation (HTB / CTF)",
            "LaTeX Technical Reporting & Knime Analytics",
          ],
        },
      ],
    },
    portfolio: {
      questLog: "QUEST LOG",
      selectCategory: "SELECT A QUEST CATEGORY TO INSPECT DELIVERABLES",
      rows: {
        projects: { pre: "CRAFTED ARTIFACTS", cat: "PROJECTS", sub: "DATA, AI, RELIABILITY & DIGITAL TWINS" },
        internships: { pre: "PROFESSIONAL EXPEDITIONS", cat: "INTERNSHIPS", sub: "CEGEDIM MAROC & NEO MOTORS · 2025-2026" },
        ctf: { pre: "OFFENSIVE SECURITY", cat: "CTF ARENA", sub: `CAPTURE THE FLAG · ${securityProfile.handle}` },
        hackathons: { pre: "INNOVATION SPRINTS", cat: "HACKATHONS", sub: "COMPETITIONS & TEAM CHALLENGES" },
        certificates: { pre: "ACHIEVEMENTS UNLOCKED", cat: "CERTIFICATES", sub: "DATACAMP DS ASSOCIATE & APISEC" },
        htb: { pre: "HANDS-ON BENCHMARKS", cat: "LABS & HTB", sub: "HTB WRITEUPS, KERBEROASTING & ETL LABS" },
      },
    },
    projects: {
      title: "CRAFTED ARTIFACTS · PROJECTS",
      teamProject: "COLLABORATIVE ENGINEERING RESEARCH",
      categories: {
        academic: "ACADEMIC & CONSULTING PROJECTS (ESITH / CPGE)",
        personal: "PERSONAL SYSTEMS & AI PROJECTS",
      },
      items: {
        othello: {
          title: "AI OTHELLO GAME SYSTEM",
          desc: "Modular Python testbed analyzing game search algorithms (Minimax vs Alpha-Beta Pruning). Achieved a 7.5x reduction in evaluated search tree nodes (~47,000 to ~6,200 nodes/move at Depth 4) with custom positional heuristics and Tkinter GUI.",
          tags: ["Python", "NumPy", "Minimax", "Alpha-Beta Pruning", "Game AI", "Tkinter"],
        },
        pathfinding: {
          title: "PATHFINDING & ROUTE OPTIMIZATION (TIPE)",
          desc: "Python simulation tool converting real satellite maps (Rabat-Salé) into traversable graph matrices. Compares BFS, Dijkstra, and A* with priority queues (heapq) across dynamic roadblocks and random traffic simulations.",
          tags: ["Python", "A*", "Dijkstra", "BFS", "OpenCV", "Graph Theory", "TIPE"],
        },
        battery_reliability: {
          title: "SMARTPHONE BATTERY RELIABILITY & WEIBULL MODELING",
          desc: "Industrial reliability engineering study at ESITH comparing standard vs fast charging duty cycles on Li-ion batteries. Parametric Weibull modeling (shape β, scale η, Anderson-Darling tests) and B10 lifespan compliance assessment (549 vs 505 cycles vs 900 threshold) with BMS thermal management recommendations.",
          tags: ["Weibull Analysis", "Minitab", "Reliability Engineering", "B10 Life Metric", "DOE", "Industrial Management", "ESITH"],
          team: true,
        },
        survey_cih: {
          title: "DIGITAL CUSTOMER EXPERIENCE & SURVEY METHODOLOGY (CIH BANK)",
          desc: "Mixed-methods qualitative & quantitative consulting research in 5 workshops (interviews, focus groups, and n=500 CAWI survey) for CIH Bank (IMC Consulting). PCA factor analysis, multiple linear regression (R² = 0.594), NPS diagnostic (-45.2), and empirical testing of 4 hypotheses via ANOVA and Student t-tests.",
          tags: ["Survey Methodology", "Inferential Statistics", "PCA & Regression", "NPS Framework", "ANOVA", "SPSS", "Mixed-Methods", "ESITH"],
          team: true,
        },
        factory_ics: {
          title: "3D FACTORY & ICS SIMULATION",
          desc: "Interactive 3D digital twin and Industrial Control System (ICS) factory simulation. Models automated assembly cells, conveyor routing, machine telemetry, and production process metrics.",
          tags: ["Python", "3D Simulation", "Digital Twin", "Industry 4.0", "Industrial Control", "ESITH"],
          status: "inProgress",
          progressBadge: "WORK IN PROGRESS",
        },
      },
    },
    internships: {
      title: "PROFESSIONAL EXPEDITIONS · INTERNSHIPS",
      sub: "ENTERPRISE DATA ENGINEERING & BI IMPACT · 2025 - 2026",
      projectsHdr: "DELIVERABLES",
      handsOnLab: "VERIFIED PRODUCTION ARCHITECTURE",
      cegedim2026: {
        title: "CEGEDIM MAROC (CETIP)",
        role: "Data Engineer & ML Intern · August - September 2026",
        desc: "Overhauled a legacy Talend ETL into a modern event-driven architecture using n8n and dbt. Designed Medallion layers (Bronze, Silver, Gold) in PostgreSQL and deployed an ML anomaly API with SHAP explainability.",
        tags: ["n8n", "Python", "dbt", "PostgreSQL", "FastAPI", "Isolation Forest", "SHAP"],
        adLab: { title: "MEDALLION DATA PIPELINE (dbt)", writeup: "ARCHITECTURE OVERVIEW" },
        rag: {
          title: "FASTAPI ANOMALY DETECTION ENGINE",
          desc: "Production-ready API combining Z-score, Isolation Forest, and SHAP feature importance to explain outliers in healthcare claims.",
        },
      },
      neomotors: {
        title: "NEO MOTORS MAROC",
        role: "Business Intelligence Intern · July 2026",
        desc: "Designed a star-schema Data Warehouse and multi-step PowerQuery ETL pipeline. Built 4 interactive Power BI dashboards tracking 12 executive KPIs and customer NPS.",
        tags: ["Power BI", "PowerQuery", "Data Warehouse", "DAX", "NPS Framework", "12 KPIs"],
        procurement: {
          title: "EXECUTIVE BI & CUSTOMER NPS SUITE",
          desc: "Full-lifecycle BI solution from data warehouse modeling to interactive decision-support dashboards and dealer customer satisfaction surveys.",
        },
      },
      talend: {
        title: "CEGEDIM MAROC (RABAT)",
        role: "ETL & Data Intern · Summer 2025",
        desc: "Built an automated Talend Open Studio batch pipeline extracting, validating (tMap), and cleaning 8,000+ medical invoices from PostgreSQL, feeding executive Power BI monitoring dashboards.",
        tags: ["Talend Open Studio", "PostgreSQL", "SQL", "Java", "Power BI", "ETL Batch"],
        batch: {
          title: "AUTOMATED BATCH ETL (TALEND)",
          desc: "Complete extraction, mapping, validation, and automated email reporting pipeline for medical billing data.",
        },
      },
    },
    ctf: {
      title: "OFFENSIVE SECURITY · CTF ARENA",
      sub: `ACTIVE CTF PLAYER & SECURITY RESEARCHER · HANDLE: ${securityProfile.handle}`,
      performanceTitle: "ARENA TELEMETRY",
      categoriesTitle: "CHALLENGE DOMAINS",
      handleNotice: `Playing CTFs and security labs as ${securityProfile.handle}. Full scoreboard links & new competition writeups syncing.`,
      cyberApocalypse: {
        title: "HACK THE BOX · CYBER APOCALYPSE CTF",
        xp: `PLAYER: ${securityProfile.handle}`,
        desc: "International jeopardy-style Capture The Flag competition hosted by Hack The Box. Tackled multi-stage web exploitation, API manipulation, cryptographic primitives, and privilege escalation challenges.",
        tags: ["Hack The Box", "Web Exploitation", "API Security", "Cryptography", "Forensics", "Linux"],
        performance: {
          rank: `PLAYER: ${securityProfile.handle}`,
          solved: "FORMAT: JEOPARDY CTF",
          score: "STATUS: ACTIVE COMPETITOR",
          team: `TEAM: ${securityProfile.teamName}`,
        },
        categories: [
          "Web Exploitation",
          "OWASP API Top 10",
          "Active Directory & Kerberos",
          "Cryptography",
          "Reverse Engineering",
          "Digital Forensics",
        ],
        extendedDesc: "Applied offensive security methodology to dissect modern web stacks (Next.js/React, Node.js, Python APIs) and enterprise authentication flows, directly strengthening data pipeline and API security engineering.",
      },
      inpt: {
        title: "IDEH · INTERNATIONAL DAYS OF ETHICAL HACKING (INPT)",
        xp: "NATIONAL CTF CIRCUIT",
        desc: "Participated in the annual Moroccan collegiate cybersecurity championship and technical workshops covering penetration testing, network enumeration, and binary analysis.",
        tags: ["INPT CTF", "Ethical Hacking", "Network Security", "Web & Pwn", "Morocco"],
      },
      adDefense: {
        title: "ENTERPRISE ACTIVE DIRECTORY & API OFFENSIVE LABS",
        xp: "HANDS-ON RESEARCH",
        desc: "Dedicated offensive/defensive research into Windows Active Directory attack paths (Kerberoasting SPN ticket extraction, hash cracking, privilege escalation) and REST API authorization flaws.",
        tags: ["Active Directory", "Kerberoasting", "MITRE ATT&CK", "APIsec", "Blue/Red Team"],
      },
    },
    hackathons: {
      title: "HACKATHONS & INNOVATION SPRINTS",
      sub: `RAPID PROTOTYPING & TEAM COMPETITIONS · ${securityProfile.handle}`,
      actinspace: {
        badge: "SPACE & DATA HACKATHON",
        title: "ACTINSPACE · INTERNATIONAL INNOVATION CHALLENGE",
        date: "24H SPRINT",
        desc: "24-hour international hackathon co-organized by CNES and ESA. Designed an applied data & satellite telemetry concept combining algorithmic route optimization with predictive analytics.",
        quote: "BRIDGING SATELLITE TELEMETRY, ALGORITHMIC OPTIMIZATION & REAL-WORLD LOGISTICS.",
        team: `Team ${securityProfile.teamName}`,
        organizer: "CNES · ESA · International Space Hackathon",
        tags: ["ActInSpace", "Satellite Data", "Rapid Prototyping", "Pitch & Business Model"],
      },
      hackdays: {
        badge: "AI & DATA SPRINT",
        title: "ENGINEERING DATA & AUTOMATION HACKDAYS",
        date: "COMPETITION",
        desc: "Intensive engineering sprint building automated event-driven data pipelines, real-time anomaly scoring microservices, and executive decision dashboards under tight time constraints.",
        organizer: "Collegiate Engineering & Data Circuit",
        tags: ["Data Engineering", "FastAPI", "Machine Learning", "Automation"],
      },
      upcoming: {
        badge: "NEXT ARENA",
        title: "2026–2027 INDUSTRIAL AI & CYBER HACKATHONS",
        date: "IN PREPARATION",
        desc: "Preparing for upcoming national and international hackathons in Industrial AI, Smart Supply Chain 4.0, and Offensive Security CTFs. Want to team up or invite me to a challenge? Reach out via the Contact page!",
        tags: ["Industry 4.0", "Applied AI", "CTF", "Open to Team Up"],
        status: "inPrep",
      },
    },
    certificates: {
      title: "ACHIEVEMENTS UNLOCKED · CERTIFICATES",
      datacamp: {
        title: "DATA SCIENTIST ASSOCIATE",
        issuer: "DataCamp · Certified Professional Credential",
        date: "2025",
        tags: ["Data Science", "Python", "SQL", "Machine Learning", "Statistical Modeling"],
      },
      apiSecurity: {
        title: "API SECURITY FUNDAMENTALS '25",
        issuer: "APIsec University · Credly Verified",
        date: "July 2025",
        tags: ["API Security", "OWASP API Top 10", "REST APIs", "Credly", "2025"],
      },
      esith: {
        title: "STATE INDUSTRIAL ENGINEERING DIPLOMA",
        issuer: "ESITH Casablanca (In Progress · Class of 2027)",
        date: "2024 - 2027",
        tags: ["Industrial Engineering", "Business & Data Management", "Supply Chain", "ESITH"],
      },
      locked: "???",
      comingSoon: "NEXT CERTIFICATION UNLOCKING SOON",
    },
    htb: {
      title: "LABS, WRITEUPS & ARCHITECTURE BENCHMARKS",
      sub: `OFFENSIVE SECURITY WRITEUPS (HTB) & DATA ENGINEERING LABS · ${securityProfile.handle}`,
      machine: "TARGET / LAB",
      difficulty: "TIER",
      viewWriteup: "OPEN WRITEUP / DOCS",
      locked: "???",
      tabs: {
        htb: "HTB & SECURITY WRITEUPS",
        cpts: "DATA & ETL LABS",
        other: "AI & ALGO BENCHMARKS",
      },
      otherDesc: "Interactive writeups and architecture benchmarks across Offensive Security, dbt Lakehouses, and Applied ML.",
      items: {
        htb: [
          {
            machine: "Active Directory · Kerberoasting Lab",
            difficulty: "Medium",
            tags: ["Active Directory", "Kerberoasting", "SPN", "Hashcat", "Windows Server"],
            writeup: "/Kerberoasting writeup.pdf",
            writeupLabel: "READ WRITEUP (PDF) >",
            description: "End-to-end Active Directory lab writeup demonstrating Service Principal Name (SPN) enumeration, TGS ticket extraction (RC4/AES), offline password cracking, and defensive mitigation controls.",
            image: "/images/AD_lab.png",
          },
          {
            machine: "HTB · Reactor (Next.js Flight RCE)",
            difficulty: "Easy",
            tags: ["Hack The Box", "Next.js", "RCE", "SQLite", "Node.js Inspector", "Privilege Escalation"],
            description: "Exploited a vulnerable React Flight implementation in Next.js to achieve Remote Code Execution, extract SQLite credentials, pivot via SSH, and escalate privileges through the exposed Node.js Inspector to root.",
            image: "/images/Reactor htb.png",
          },
          {
            machine: "Web App · Unauthenticated Path Traversal",
            difficulty: "Easy",
            tags: ["CVE Analysis", "Path Traversal", "Nmap", "Linux Enumeration", "Web Security"],
            description: "Identified and exploited an arbitrary file-read vulnerability via directory traversal to extract configuration secrets and service credentials without prior authentication.",
            image: "/images/HTB.png",
          },
        ],
        cpts: [
          {
            machine: "Medallion Lakehouse · dbt + n8n + PostgreSQL",
            difficulty: "Production",
            tags: ["dbt", "n8n", "PostgreSQL", "Bronze/Silver/Gold", "Event-Driven ETL"],
            writeup: "/portfolio/internships",
            writeupLabel: "VIEW ARCHITECTURE >",
            description: "Event-driven Medallion architecture replacing legacy batch jobs: automated webhook ingestion via n8n into Bronze staging, dbt SQL transformations into normalized Silver & analytical Gold marts.",
            image: "/images/cegedim_dbt_medallion.png",
          },
          {
            machine: "Talend Batch Engine · 8,000+ Medical Invoices",
            difficulty: "Production",
            tags: ["Talend Open Studio", "PostgreSQL", "tMap", "Java", "Automated Reporting"],
            writeup: "/portfolio/internships",
            writeupLabel: "VIEW PIPELINE >",
            description: "High-throughput Talend ETL job performing schema validation, anomaly rejection routing, and automated SMTP reporting across 8,000+ healthcare billing records.",
            image: "/images/cegedim_talend_global_flow.png",
          },
        ],
        other: [
          {
            machine: "FastAPI · Isolation Forest & SHAP Outlier Engine",
            difficulty: "Applied ML",
            tags: ["FastAPI", "Isolation Forest", "SHAP", "Z-Score", "Python"],
            writeup: "/portfolio/internships",
            writeupLabel: "VIEW ML FLOW >",
            description: "Real-time anomaly detection microservice combining statistical Z-scores with unsupervised Isolation Forest and game-theoretic SHAP feature attribution.",
            image: "/images/cegedim_fastapi_flow.png",
          },
          {
            machine: "A* vs. Dijkstra · Satellite Graph Benchmark",
            difficulty: "Algorithm",
            tags: ["A* Search", "Dijkstra", "BFS", "Priority Queue", "OpenCV"],
            writeup: "/docs/Optimisation_trajet_algorithmes_TIPE.pdf",
            writeupLabel: "VIEW TIPE SLIDES (PDF) >",
            description: "Empirical benchmark comparing heuristic A* against uniform-cost Dijkstra and BFS on real Rabat-Salé satellite road networks with dynamic obstacle injection.",
            image: "/images/astar_exploration.gif",
          },
        ],
      },
    },
    contact: {
      title: "JOIN MY PARTY · CONTACT",
      handle: securityProfile.handle,
      sendRaven: "SEND A RAVEN",
      bubbles: {
        default: [
          "WANT TO TEAM UP FOR A PFE?", "CLICK A LINK TO CONNECT!", "READY FOR PFE 2027 & DATA/GI QUESTS!",
          "CHECK OUT MY GITHUB (@ELIMSI)!", "POST A MISSION ON THE QUEST BOARD BELOW!", "JOIN MY PARTY?",
        ],
        linkedin: "LET'S CONNECT ON LINKEDIN!", github: "EXPLORE MY GITHUB REPOS (@ELIMSI)!", tryhackme: "TRYHACKME & SECURITY LABS!",
        mail: "SEND ME AN EMAIL DIRECTLY!", x: "FOLLOW ME ON X!", discord: "PING ME ON DISCORD!",
        ctftime: "CTF COMPETITIONS & RANKINGS!", medium: "TECHNICAL ARTICLES & WRITEUPS!", spotify: "CODING PLAYLISTS!",
        hackthebox: "HACK THE BOX LABS & MACHINES!", seeYou: "QUEST ACCEPTED! SEE YOU SOON!",
      },
      form: {
        badge: "RECRUITER QUEST BOARD",
        hudLevel: "LVL.99 RECRUITER HUD",
        title: "POST A PFE QUEST · DISPATCH MISSION",
        sub: "Looking for an Industrial & Data Engineering intern (PFE 2027)? Propose your mission directly.",
        nameLabel: "YOUR NAME & ROLE",
        namePlaceholder: "e.g. Sarah Bennani · Lead Data Engineer",
        companyLabel: "COMPANY / GUILD",
        companyPlaceholder: "e.g. Capgemini, PwC, OCP, Cegedim, Tech Corp...",
        emailLabel: "WORK EMAIL",
        emailPlaceholder: "sarah@company.com",
        typeLabel: "CONTRACT / OPPORTUNITY TYPE",
        typeOptions: [
          "Stage PFE (End-of-Studies 2027)",
          "CDI / Graduate Program",
          "Stage d'Application",
          "Consulting / Freelance Mission",
          "Other Opportunity",
        ],
        domainLabel: "TECHNICAL DOMAIN FOCUS",
        domainOptions: [
          "Data Engineering & ETL (dbt, SQL, Pipelines)",
          "Business Intelligence & Analytics (Power BI, DWH)",
          "Process Automation & Industry 4.0",
          "Applied Machine Learning & Python",
          "Supply Chain & Operations Optimization",
          "Full-Stack / Hybrid Project",
        ],
        dateLabel: "DESIRED START DATE",
        datePlaceholder: "e.g. February / March 2027",
        messageLabel: "MISSION BRIEF / JOB LINK",
        messagePlaceholder: "Briefly describe the mission, tech stack, or paste a link to the job offer...",
        submitBtn: "DISPATCH QUEST ⚡",
        submitting: "TRANSMITTING TO ISMAIL...",
        successTitle: "QUEST DISPATCHED SUCCESSFULLY!",
        successBadge: "TRANSMISSION CONFIRMED",
        successMsg: "A confirmation email has been dispatched to your inbox. Ismail will review your quest and reply within 24 hours.",
        autoTransmissionTitle: "✦ AUTOMATED TRANSMISSION TRIGGERED ✦",
        autoTransmissionSub: "CV & Calendly sent · Instant notification pinged to Ismail",
        successCta: "DISPATCH ANOTHER MISSION",
        errorMsg: "Transmission failed. Please check required fields or write directly to ismail.elkhobzi@esith.net",
      },
    },
    common: {
      back: "BACK TO OVERWORLD", backPortfolio: "BACK TO QUEST LOG", viewRepo: "VIEW REPO", viewProject: "VIEW PROJECT",
      viewReport: "VIEW REPORT (PDF)", viewSlides: "VIEW SLIDES (PDF)",
      verifyBadge: "VERIFY CREDLY", viewPdf: "VIEW PDF",
      writeupSoon: "WRITEUP · SOON", githubSoon: "GITHUB · SOON",
      completed: "COMPLETED", upcoming: "UPCOMING", inProgress: "IN PROGRESS",
      inPrep: "IN PREPARATION", participated: "PARTICIPATED",
      noImage: "NO PREVIEW",
    },
  },
  fr: {
    home: {
      title: "ISMAIL EL KHOBZI",
      subtitle: "MARCHE VERS UN DOSSIER, CLIQUE POUR BOUGER OU UTILISE L'ACCÈS RAPIDE",
      hud: "WASD / FLÈCHES · BOUGER\nK · ATTAQUE ÉPÉE\nCLIQUE DRACO · FLAMME",
      aboutLabel: "À Propos",
      portfolioLabel: "Portfolio",
      contactLabel: "Contact",
      fastTrackLabel: "ACCÈS RAPIDE RECRUTEUR :",
      fastCv: "CV (PDF)",
      fastProjects: "PROJETS",
      fastInternships: "STAGES",
      fastQuest: "PROPOSER UN PFE",
      catPrompt: "ROAR ! MOI C'EST DRACO LE MINI DRAGON ! CLIQUE OU CARESSE-MOI POUR LES SECRETS D'ISMAIL !",
      catSecret: "TOUJOURS LÀ ? SECRET DÉBLOQUÉ : ISMAIL ALLIE GÉNIE INDUSTRIEL, DATA ENGINEERING MODERNE & CYBERSÉCURITÉ !",
      catBubbles: [
        "ROAR ! MOI C'EST DRACO LE MINI DRAGON ! JE GARDE LES PIPELINES & REPOS D'ISMAIL !",
        "*CRACHE UNE BRAISE PIXEL*... ISMAIL AIME LES ÉCHECS, LA GUITARE ET LA NATATION !",
        "*BAT DES AILES*... MON MAÎTRE EST ÉLÈVE-INGÉNIEUR EN GÉNIE INDUSTRIEL & DATA À L'ESITH !",
        "C'EST DRACO ! TU SAVAIS QU'ISMAIL A RÉDUIT L'ARBRE MINIMAX D'OTHELLO DE 7.5X ?",
        "GROWL ! LE VRAI BOSS ICI C'EST MOI. ISMAIL CONÇOIT DES ARCHITECTURES dbt POUR MOI.",
        "PSST... EN CTF ET SUR GITHUB, SON PSEUDO EST @ELIMSI !",
      ],
    },
    loading: {
      label: "CHARGEMENT DU MONDE",
      skip: "CLIQUE N'IMPORTE OÙ POUR PASSER",
    },
    nav: {
      navigate: "NAVIGUER",
      home: "ACCUEIL (MONDE)",
      about: "À PROPOS & FORMATION",
      portfolio: "JOURNAL DE QUÊTES",
      projects: "PROJETS",
      internships: "STAGES",
      ctf: "ARÈNE CTF",
      labs: "LABS HTB & DATA",
      contact: "QUÊTE RECRUTEUR",
      replay: "REJOUER L'INTRO",
      dark: "MODE SOMBRE",
      light: "MODE CLAIR",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
    },
    about: {
      badgeProfile: "PROFIL JOUEUR",
      badgeLvl: "INGÉNIEUR GÉNIE INDUSTRIEL & DATA",
      badgeClass: "CLASSE : BUSINESS & DATA MANAGEMENT",
      badgeGuild: "GUILDE : ESITH CASABLANCA",
      bubble: "QUI SUIS-JE ?",
      name: "ISMAIL EL KHOBZI",
      titleLabel: "TITRE",
      titleVal: "INGÉNIEUR GÉNIE INDUSTRIEL & DATA",
      statusLabel: "STATUT",
      statusVal: "CANDIDAT STAGE PFE (PROMO 2027)",
      clazz: "FILIÈRE",
      clazzVal: "BUSINESS & DATA MANAGEMENT",
      guild: "ÉCOLE",
      guildVal: "ESITH CASABLANCA",
      lvl: "TITRE",
      age: "STATUT",
      currentQuest: "QUÊTE ACTUELLE :",
      questText: "À LA RECHERCHE D'UN STAGE DE FIN D'ÉTUDES (PFE 2027) EN DATA ENGINEERING, BUSINESS INTELLIGENCE, IA & EXCELLENCE OPÉRATIONNELLE.",
      guildAffiliation: "AFFILIATION ACADÉMIQUE",
      schoolName: "ÉCOLE SUPÉRIEURE DES INDUSTRIES DU TEXTILE ET DE L'HABILLEMENT (ESITH)",
      schoolProg: "CYCLE INGÉNIEUR D'ÉTAT · GÉNIE INDUSTRIEL (OPTION BUSINESS & DATA MANAGEMENT)",
      downloadCV: "TÉLÉCHARGER CV (PDF)",
      postQuestCta: "PROPOSER UN PFE >",
      educationTitle: "PARCOURS ACADÉMIQUE & FORMATION",
      educationSub: "DE LA RIGUEUR MATHÉMATIQUE (CPGE MP) AU GÉNIE INDUSTRIEL & DATA ENGINEERING (ESITH)",
      education: [
        {
          period: "2024 – 2027",
          degree: "DIPLÔME D'INGÉNIEUR D'ÉTAT EN GÉNIE INDUSTRIEL",
          school: "ESITH Casablanca · Option Business & Data Management",
          badge: "DERNIÈRE ANNÉE · PFE 2027",
          desc: "Double compétence alliant l'excellence opérationnelle du Génie Industriel (Supply Chain, Lean Manufacturing, Fiabilité Statistique, Méthodologie d'Enquête) au Data Engineering moderne (ETL/ELT, Data Warehousing, BI, Machine Learning).",
          tags: ["Génie Industriel", "Data Science", "Supply Chain", "Lean Six Sigma", "ERP", "Recherche Opérationnelle"],
          logo: "/images/esith.png",
        },
        {
          period: "2020 – 2024",
          degree: "CLASSES PRÉPARATOIRES AUX GRANDES ÉCOLES D'INGÉNIEURS (CPGE · MP)",
          school: "CPGE Ibnou Baja · Mathématiques, Physique & Sciences de l'Ingénieur",
          badge: "FILIÈRE MP",
          desc: "Formation scientifique intensive en algèbre linéaire, analyse, probabilités, algorithmique avancée, théorie des graphes (TIPE optimisation de trajets) et physique mathématique.",
          tags: ["CPGE MP", "Mathématiques Avancées", "Algorithmique", "Théorie des Graphes", "Python", "TIPE"],
          logo: "/images/cpge.png",
        },
        {
          period: "2019 – 2020",
          degree: "BACCALAURÉAT SCIENCES MATHÉMATIQUES A",
          school: "Ministère de l'Éducation Nationale · Maroc",
          badge: "MENTION BIEN",
          desc: "Cursus scientifique d'excellence axé sur les mathématiques fondamentales, l'analyse et la physique théorique.",
          tags: ["Sciences Maths A", "Mention Bien", "Mathématiques", "Physique"],
        },
      ],
      skillsTitle: "COMPÉTENCES & ARSENAL TECHNIQUE",
      skillsSub: "CLIQUEZ SUR UN DOMAINE POUR EXPLORER LES OUTILS, FRAMEWORKS & MÉTHODOLOGIES",
      skills: [
        {
          title: "DATA ENGINEERING & PIPELINES ETL MODERNES",
          items: [
            "dbt (Architecture Medallion Bronze / Silver / Gold)",
            "Talend Open Studio (Batch ETL, Validation tMap)",
            "PostgreSQL & Modélisation SQL Avancée",
            "Automatisation Événementielle sous n8n",
            "Ingestion d'APIs REST & Orchestration Webhooks",
            "Data Quality, Mapping de Schémas & Dédoublonnage",
          ],
        },
        {
          title: "BUSINESS INTELLIGENCE & DATA WAREHOUSING",
          items: [
            "Power BI (Tableaux de Bord Exécutifs & Data Storytelling)",
            "Modélisation Dimensionnelle & Schéma en Étoile (Star Schema)",
            "PowerQuery ETL Multi-Étapes",
            "Mesures DAX & Indicateurs Temporels (KPIs)",
            "Framework NPS & Analyse de Satisfaction Client",
            "Pilotage de la Performance Commerciale & Industrielle",
          ],
        },
        {
          title: "IA APPLIQUÉE, MACHINE LEARNING & STATISTIQUES",
          items: [
            "Python (pandas, NumPy, scikit-learn, OpenCV)",
            "Microservices ML en Production avec FastAPI",
            "Détection d'Anomalies (Isolation Forest, Z-Score, Explicabilité SHAP)",
            "IA de Jeu & Heuristiques (Minimax, Élagage Alpha-Beta)",
            "Optimisation sur Graphes (A*, Dijkstra, BFS)",
            "Statistiques Inférentielles (ACP, Régression Multiple, ANOVA, R, SPSS)",
          ],
        },
        {
          title: "GÉNIE INDUSTRIEL & EXCELLENCE OPÉRATIONNELLE",
          items: [
            "Ingénierie de la Fiabilité & Loi de Weibull (Durée B10, Minitab)",
            "Prévision de la Demande, Stocks & Supply Chain Management",
            "Gestion de Production, Lean Manufacturing & Industrie 4.0",
            "Méthodologie d'Enquête & Conseil Quali-Quanti (CAWI)",
            "Systèmes d'Information d'Entreprise & ERP",
            "Marketing Stratégique, Digital & Communication 360°",
          ],
        },
        {
          title: "DEVOPS, SYSTÈMES & CYBERSÉCURITÉ OFFENSIVE",
          items: [
            "Docker & Conteneurisation d'Applications",
            "Git, GitHub & Bonnes Pratiques de Versioning",
            "Administration Linux CLI & Scripting Bash",
            "Sécurité Active Directory & Analyse Kerberoasting",
            "OWASP API Security Top 10 & Tests d'Intrusion (HTB / CTF)",
            "Rédaction Scientifique LaTeX & Knime Analytics",
          ],
        },
      ],
    },
    portfolio: {
      questLog: "JOURNAL DE QUÊTES",
      selectCategory: "SÉLECTIONNEZ UNE CATÉGORIE POUR EXPLORER LES RÉALISATIONS",
      rows: {
        projects: { pre: "ARTEFACTS FORGÉS", cat: "PROJETS", sub: "DATA, IA, FIABILITÉ & JUMEAU NUMÉRIQUE" },
        internships: { pre: "EXPÉDITIONS EN ENTREPRISE", cat: "STAGES", sub: "CEGEDIM MAROC & NEO MOTORS · 2025-2026" },
        ctf: { pre: "CYBERSÉCURITÉ OFFENSIVE", cat: "ARÈNE CTF", sub: `CAPTURE THE FLAG · ${securityProfile.handle}` },
        hackathons: { pre: "SPRINTS D'INNOVATION", cat: "HACKATHONS", sub: "COMPÉTITIONS & DÉFIS EN ÉQUIPE" },
        certificates: { pre: "SUCCÈS DÉBLOQUÉS", cat: "CERTIFICATS", sub: "DATACAMP DS ASSOCIATE & APISEC" },
        htb: { pre: "BENCHMARKS TECHNIQUES", cat: "LABS & HTB", sub: "WRITEUPS HTB, KERBEROASTING & LABS DATA" },
      },
    },
    projects: {
      title: "ARTEFACTS FORGÉS · PROJETS",
      teamProject: "RECHERCHE & INGÉNIERIE COLLABORATIVE",
      categories: {
        academic: "PROJETS ACADÉMIQUES & ÉTUDES DE CONSEIL (ESITH / CPGE)",
        personal: "PROJETS PERSONNELS · SYSTÈMES & IA",
      },
      items: {
        othello: {
          title: "SYSTÈME D'IA DU JEU OTHELLO",
          desc: "Banc d'essai modulaire en Python comparant les algorithmes de recherche heuristique (Minimax vs Élagage Alpha-Beta). Réduction de 7.5x de l'arbre d'exploration (~47k à ~6.2k nœuds/coup à profondeur 4) avec interface Tkinter.",
          tags: ["Python", "NumPy", "Minimax", "Élagage Alpha-Beta", "Game AI", "Tkinter"],
        },
        pathfinding: {
          title: "OPTIMISATION D'UN TRAJET (TIPE)",
          desc: "Outil d'exploration et d'optimisation de trajets modélisant des cartes satellites réelles (Rabat-Salé) en graphes navigables. Benchmark de BFS, Dijkstra et A* avec files de priorité (heapq) et obstacles dynamiques.",
          tags: ["Python", "A*", "Dijkstra", "BFS", "OpenCV", "Théorie des Graphes", "TIPE"],
        },
        battery_reliability: {
          title: "ANALYSE DE FIABILITÉ : BATTERIES DE SMARTPHONE",
          desc: "Étude d'ingénierie fiabilité à l'ESITH évaluant l'impact des profils de charge standard vs rapide sur batteries Li-ion. Modélisation paramétrique de Weibull (paramètre β, échelle η, tests d'adéquation Anderson-Darling), calcul B10 (549 vs 505 cycles vs 900 requis) et préconisations de gestion thermique BMS.",
          tags: ["Loi de Weibull", "Minitab", "Fiabilité Industrielle", "Métrique B10", "Plan d'Expériences", "Génie Industriel", "ESITH"],
          team: true,
        },
        survey_cih: {
          title: "EXPÉRIENCE CLIENT DIGITALE & ENQUÊTE (CIH BANK)",
          desc: "Étude méthodologique mixte quali-quanti en 5 ateliers (entretiens, focus groups et questionnaire CAWI sur n=500 clients) pour CIH Bank (Cabinet IMC). Analyse factorielle ACP, modélisation causale par régression multiple (R² = 0.594), diagnostic NPS (-45.2) et validation de 4 hypothèses empiriques (ANOVA, Student t, Pearson).",
          tags: ["Méthodologie d'Enquête", "Statistiques Inférentielles", "ACP & Régression", "NPS (-45.2)", "ANOVA", "SPSS", "Quali-Quanti", "ESITH"],
          team: true,
        },
        factory_ics: {
          title: "SIMULATION D'USINE 3D & CONTRÔLE INDUSTRIEL",
          desc: "Jumeau numérique 3D interactif et simulation d'usine avec contrôle industriel (ICS). Modélisation des lignes de production automatisées, flux logistiques et supervision télémétrique en temps réel.",
          tags: ["Python", "Simulation 3D", "Jumeau Numérique", "Industrie 4.0", "Génie Industriel", "ESITH"],
          status: "inProgress",
          progressBadge: "EN DÉVELOPPEMENT",
        },
      },
    },
    internships: {
      title: "EXPÉDITIONS EN ENTREPRISE · STAGES",
      sub: "IMPACT DATA ENGINEERING & BI EN ENTREPRISE · 2025 - 2026",
      projectsHdr: "LIVRABLES",
      handsOnLab: "ARCHITECTURE VALIDÉE EN ENTREPRISE",
      cegedim2026: {
        title: "CEGEDIM MAROC (CETIP)",
        role: "Stagiaire Data Engineer & ML · Août - Septembre 2026",
        desc: "Refonte d'un pipeline ETL Legacy vers une architecture événementielle avec n8n et dbt. Modélisation en couches Medallion (Bronze, Silver, Gold) sous PostgreSQL et déploiement d'une API FastAPI de détection d'anomalies en temps réel.",
        tags: ["n8n", "Python", "dbt", "PostgreSQL", "FastAPI", "Isolation Forest", "SHAP"],
        adLab: { title: "PIPELINE MEDALLION (dbt)", writeup: "VUE ARCHITECTURE" },
        rag: {
          title: "API DE DÉTECTION D'ANOMALIES ML",
          desc: "Microservice FastAPI en production combinant Z-score, Isolation Forest et explicabilité SHAP pour sécuriser les flux de facturation.",
        },
      },
      neomotors: {
        title: "NEO MOTORS MAROC",
        role: "Stagiaire Business Intelligence · Juillet 2026",
        desc: "Conception d'un Data Warehouse en étoile et pipeline ETL PowerQuery en 9 étapes. Développement de 4 dashboards Power BI interactifs (12 KPIs) et framework NPS.",
        tags: ["Power BI", "PowerQuery", "Data Warehouse", "DAX", "Framework NPS", "12 KPIs"],
        procurement: {
          title: "SUITE DÉCISIONNELLE BI & ENQUÊTES NPS",
          desc: "Solution BI complète allant de la modélisation dimensionnelle aux dashboards exécutifs de direction et enquêtes de satisfaction réseau.",
        },
      },
      talend: {
        title: "CEGEDIM MAROC (RABAT)",
        role: "Stagiaire Initiation ETL & Data · Été 2025",
        desc: "Développement d'un batch automatisé sous Talend Open Studio pour l'extraction, la validation (tMap) et le nettoyage de 8 000+ factures médicales issues de PostgreSQL, alimentant les reportings analytiques Power BI.",
        tags: ["Talend Open Studio", "PostgreSQL", "SQL", "Java", "Power BI", "Batch ETL"],
        batch: {
          title: "BATCH ETL AUTOMATISÉ (TALEND)",
          desc: "Flux complet d'extraction, de filtrage des anomalies, d'insertion en base et d'envoi automatisé par e-mail pour l'analyse des factures.",
        },
      },
    },
    ctf: {
      title: "CYBERSÉCURITÉ OFFENSIVE · ARÈNE CTF",
      sub: `JOUEUR CTF ACTIF & RECHERCHE SÉCURITÉ · PSEUDO : ${securityProfile.handle}`,
      performanceTitle: "TÉLÉMÉTRIE ARÈNE",
      categoriesTitle: "DOMAINES DE CHALLENGES",
      handleNotice: `Participation aux CTFs et labs offensifs sous le pseudo ${securityProfile.handle}. Liens de profils et nouveaux writeups synchronisés.`,
      cyberApocalypse: {
        title: "HACK THE BOX · CYBER APOCALYPSE CTF",
        xp: `JOUEUR : ${securityProfile.handle}`,
        desc: "Compétition internationale Capture The Flag organisée par Hack The Box. Résolution de challenges d'exploitation web, sécurité des APIs, cryptographie appliquée et élévation de privilèges.",
        tags: ["Hack The Box", "Exploitation Web", "Sécurité API", "Cryptographie", "Forensics", "Linux"],
        performance: {
          rank: `PSEUDO: ${securityProfile.handle}`,
          solved: "FORMAT: JEOPARDY CTF",
          score: "STATUT: COMPÉTITEUR ACTIF",
          team: `ÉQUIPE: ${securityProfile.teamName}`,
        },
        categories: [
          "Exploitation Web",
          "OWASP API Top 10",
          "Active Directory & Kerberos",
          "Cryptographie",
          "Rétro-Ingénierie",
          "Investigation Numérique (Forensics)",
        ],
        extendedDesc: "Application d'une méthodologie offensive sur des architectures modernes (Next.js/React, Node.js, microservices Python) et des flux d'authentification d'entreprise, renforçant directement la sécurité des pipelines data.",
      },
      inpt: {
        title: "IDEH · INTERNATIONAL DAYS OF ETHICAL HACKING (INPT)",
        xp: "CIRCUIT NATIONAL CTF",
        desc: "Participation au championnat national universitaire de cybersécurité et aux ateliers techniques portant sur les tests d'intrusion, l'énumération réseau et l'analyse de vulnérabilités.",
        tags: ["INPT CTF", "Ethical Hacking", "Sécurité Réseau", "Web & Pwn", "Maroc"],
      },
      adDefense: {
        title: "LABS OFFENSIFS ACTIVE DIRECTORY & SÉCURITÉ DES APIS",
        xp: "RECHERCHE PRATIQUE",
        desc: "Travaux pratiques d'audit offensif et défensif sur environnements Windows Active Directory (attaque Kerberoasting, extraction de tickets SPN, cassage de hash) et sécurisation d'APIs REST.",
        tags: ["Active Directory", "Kerberoasting", "MITRE ATT&CK", "APIsec", "Red/Blue Team"],
      },
    },
    hackathons: {
      title: "HACKATHONS & SPRINTS D'INNOVATION",
      sub: `PROTOTYPAGE RAPIDE & COMPÉTITIONS EN ÉQUIPE · ${securityProfile.handle}`,
      actinspace: {
        badge: "HACKATHON SPATIAL & DATA",
        title: "ACTINSPACE · CHALLENGE INTERNATIONAL D'INNOVATION",
        date: "SPRINT 24H",
        desc: "Hackathon international de 24 heures co-organisé par le CNES et l'ESA. Conception d'une solution croisant données satellitaires, optimisation algorithmique de parcours et analytique prédictive.",
        quote: "CROISER TÉLÉMÉTRIE SATELLITAIRE, OPTIMISATION ALGORITHMIQUE & LOGISTIQUE TERRAIN.",
        team: `Équipe ${securityProfile.teamName}`,
        organizer: "CNES · ESA · International Space Hackathon",
        tags: ["ActInSpace", "Données Satellites", "Prototypage Rapide", "Pitch & Business Model"],
      },
      hackdays: {
        badge: "SPRINT IA & DATA",
        title: "HACKDAYS · AUTOMATISATION & DATA ENGINEERING",
        date: "COMPÉTITION",
        desc: "Sprint intensif d'ingénierie dédié au prototypage de flux data événementiels, microservices de détection d'anomalies en temps réel et tableaux de bord décisionnels.",
        organizer: "Circuit Universitaire Ingénierie & Data",
        tags: ["Data Engineering", "FastAPI", "Machine Learning", "Automatisation"],
      },
      upcoming: {
        badge: "PROCHAINE ARÈNE",
        title: "HACKATHONS IA INDUSTRIELLE & CYBER 2026–2027",
        date: "EN PRÉPARATION",
        desc: "Préparation des prochains hackathons nationaux et internationaux en IA Industrielle, Supply Chain 4.0 et CTFs de cybersécurité. Vous souhaitez former une équipe ou proposer un défi ? Contactez-moi !",
        tags: ["Industrie 4.0", "IA Appliquée", "CTF", "Ouvert aux Équipes"],
        status: "inPrep",
      },
    },
    certificates: {
      title: "SUCCÈS DÉBLOQUÉS · CERTIFICATS",
      datacamp: {
        title: "DATA SCIENTIST ASSOCIATE",
        issuer: "DataCamp · Certification Professionnelle",
        date: "2025",
        tags: ["Data Science", "Python", "SQL", "Machine Learning", "Modélisation Statistique"],
      },
      apiSecurity: {
        title: "FONDAMENTAUX DE LA SÉCURITÉ DES APIS ('25)",
        issuer: "APIsec University · Vérifié Credly",
        date: "Juillet 2025",
        tags: ["Sécurité des APIs", "OWASP API Top 10", "APIs REST", "Credly", "2025"],
      },
      esith: {
        title: "DIPLÔME D'INGÉNIEUR D'ÉTAT EN GÉNIE INDUSTRIEL",
        issuer: "ESITH Casablanca (En cours · Promo 2027)",
        date: "2024 - 2027",
        tags: ["Génie Industriel", "Business & Data Management", "Supply Chain", "ESITH"],
      },
      locked: "???",
      comingSoon: "PROCHAINE CERTIFICATION BIENTÔT DÉBLOQUÉE",
    },
    htb: {
      title: "LABS, WRITEUPS & BENCHMARKS D'ARCHITECTURE",
      sub: `WRITEUPS OFFENSIFS (HTB) & LABS DATA ENGINEERING · ${securityProfile.handle}`,
      machine: "CIBLE / LAB",
      difficulty: "NIVEAU",
      viewWriteup: "OUVRIR WRITEUP / DOCS",
      locked: "???",
      tabs: {
        htb: "WRITEUPS HTB & SÉCURITÉ",
        cpts: "LABS DATA & ETL",
        other: "BENCHMARKS IA & ALGO",
      },
      otherDesc: "Writeups techniques et benchmarks d'architecture en cybersécurité offensive, Data Warehousing dbt et Machine Learning appliqué.",
      items: {
        htb: [
          {
            machine: "Active Directory · Lab Kerberoasting",
            difficulty: "Medium",
            tags: ["Active Directory", "Kerberoasting", "SPN", "Hashcat", "Windows Server"],
            writeup: "/Kerberoasting writeup.pdf",
            writeupLabel: "LIRE LE WRITEUP (PDF) >",
            description: "Writeup complet d'attaque et défense Active Directory : énumération des comptes de service (SPN), extraction des tickets TGS Kerberos, cassage hors-ligne et recommandations de durcissement.",
            image: "/images/AD_lab.png",
          },
          {
            machine: "HTB · Reactor (Next.js Flight RCE)",
            difficulty: "Easy",
            tags: ["Hack The Box", "Next.js", "RCE", "SQLite", "Node.js Inspector", "Privesc"],
            description: "Exploitation d'une implémentation vulnérable React Flight sous Next.js pour obtenir une exécution de code à distance (RCE), extraire des identifiants SQLite, pivoter en SSH et élever les privilèges via Node.js Inspector.",
            image: "/images/Reactor htb.png",
          },
          {
            machine: "Web App · Path Traversal Non Authentifié",
            difficulty: "Easy",
            tags: ["Analyse CVE", "Path Traversal", "Nmap", "Énumération Linux", "Sécurité Web"],
            description: "Identification et exploitation d'une vulnérabilité de traversée de répertoires permettant la lecture arbitraire de fichiers de configuration et l'extraction de secrets sans authentification.",
            image: "/images/HTB.png",
          },
        ],
        cpts: [
          {
            machine: "Lakehouse Medallion · dbt + n8n + PostgreSQL",
            difficulty: "Production",
            tags: ["dbt", "n8n", "PostgreSQL", "Bronze/Silver/Gold", "ETL Événementiel"],
            writeup: "/portfolio/internships",
            writeupLabel: "VOIR L'ARCHITECTURE >",
            description: "Architecture Medallion événementielle remplaçant les batchs legacy : ingestion webhook automatisée via n8n vers Bronze, transformations SQL dbt vers les couches Silver et Gold.",
            image: "/images/cegedim_dbt_medallion.png",
          },
          {
            machine: "Moteur Batch Talend · 8 000+ Factures Médicales",
            difficulty: "Production",
            tags: ["Talend Open Studio", "PostgreSQL", "tMap", "Java", "Reporting Automatisé"],
            writeup: "/portfolio/internships",
            writeupLabel: "VOIR LE PIPELINE >",
            description: "Flux ETL batch sous Talend assurant la validation de schémas, l'isolement des rejets tMap et l'envoi automatisé de bilans analytiques sur plus de 8 000 factures.",
            image: "/images/cegedim_talend_global_flow.png",
          },
        ],
        other: [
          {
            machine: "FastAPI · Détection d'Anomalies Isolation Forest & SHAP",
            difficulty: "ML Appliqué",
            tags: ["FastAPI", "Isolation Forest", "SHAP", "Z-Score", "Python"],
            writeup: "/portfolio/internships",
            writeupLabel: "VOIR LE FLUX ML >",
            description: "Microservice de détection d'irrégularités en temps réel combinant Z-score statistique, Isolation Forest non supervisé et explicabilité locale par valeurs SHAP.",
            image: "/images/cegedim_fastapi_flow.png",
          },
          {
            machine: "A* vs Dijkstra · Benchmark sur Graphes Satellites",
            difficulty: "Algorithme",
            tags: ["Algorithme A*", "Dijkstra", "BFS", "Files de Priorité", "OpenCV"],
            writeup: "/docs/Optimisation_trajet_algorithmes_TIPE.pdf",
            writeupLabel: "VOIR SLIDES TIPE (PDF) >",
            description: "Benchmark comparatif de l'algorithme heuristique A* face à Dijkstra et BFS sur réseaux routiers extraits d'images satellites (Rabat-Salé) avec obstacles dynamiques.",
            image: "/images/astar_exploration.gif",
          },
        ],
      },
    },
    contact: {
      title: "REJOINS MA PARTIE · CONTACT",
      handle: securityProfile.handle,
      sendRaven: "ENVOYER UN CORBEAU",
      bubbles: {
        default: [
          "ON FAIT ÉQUIPE POUR UN PFE ?", "CLIQUE SUR UN LIEN POUR ME REJOINDRE !", "DISPONIBLE POUR UN STAGE PFE 2027 (DATA / GI) !",
          "DÉCOUVRE MON GITHUB (@ELIMSI) !", "PROPOSE UNE MISSION SUR LE TABLEAU CI-DESSOUS !", "REJOINS MA PARTIE ?",
        ],
        linkedin: "CONNECTONS-NOUS SUR LINKEDIN !", github: "EXPLORE MON CODE SUR GITHUB (@ELIMSI) !", tryhackme: "LABS TRYHACKME & CYBERSÉCURITÉ !",
        mail: "ENVOIE-MOI UN E-MAIL DIRECT !", x: "SUIS-MOI SUR X !", discord: "CONTACTE-MOI SUR DISCORD !",
        ctftime: "COMPÉTITIONS CTF & CLASSEMENTS !", medium: "ARTICLES TECHNIQUES & WRITEUPS !", spotify: "PLAYLISTS DE CODE !",
        hackthebox: "MACHINES & LABS HACK THE BOX !", seeYou: "QUÊTE ACCEPTÉE ! À TRÈS BIENTÔT !",
      },
      form: {
        badge: "TABLEAU DES QUÊTES RECRUTEUR",
        hudLevel: "HUD RECRUTEUR NV.99",
        title: "TRANSMETTRE UNE MISSION · QUÊTE RECRUTEUR",
        sub: "À la recherche d'un profil Génie Industriel & Data (PFE 2027) ? Proposez votre sujet directement.",
        nameLabel: "VOTRE NOM & FONCTION",
        namePlaceholder: "ex: Sarah Bennani · Lead Data Engineer",
        companyLabel: "ENTREPRISE / GUILDE",
        companyPlaceholder: "ex: Capgemini, PwC, OCP, Cegedim, Tech Corp...",
        emailLabel: "EMAIL PROFESSIONNEL",
        emailPlaceholder: "sarah@entreprise.com",
        typeLabel: "TYPE DE CONTRAT / OPPORTUNITÉ",
        typeOptions: [
          "Stage PFE (Fin d'études 2027)",
          "CDI / Graduate Program",
          "Stage d'Application",
          "Mission Conseil / Freelance",
          "Autre Opportunité",
        ],
        domainLabel: "DOMAINE D'INTERVENTION CIBLÉ",
        domainOptions: [
          "Data Engineering & ETL (dbt, SQL, Pipelines)",
          "Business Intelligence & Analytics (Power BI, DWH)",
          "Automatisation des Processus & Industrie 4.0",
          "Machine Learning Appliqué & Python",
          "Supply Chain & Optimisation des Opérations",
          "Projet Hybride / Full-Stack Data",
        ],
        dateLabel: "DÉBUT DE MISSION SOUHAITÉ",
        datePlaceholder: "ex: Février / Mars 2027",
        messageLabel: "DESCRIPTIF DE MISSION / LIEN DE L'OFFRE",
        messagePlaceholder: "Décrivez brièvement les objectifs, la stack technique ou collez le lien de l'offre...",
        submitBtn: "TRANSMETTRE LA MISSION ⚡",
        submitting: "TRANSMISSION À ISMAIL...",
        successTitle: "MISSION TRANSMISE AVEC SUCCÈS !",
        successBadge: "TRANSMISSION CONFIRMÉE",
        successMsg: "Un accusé de réception a été envoyé à votre adresse email. Ismail examinera votre quête et vous répondra sous 24h.",
        autoTransmissionTitle: "✦ SÉQUENCE AUTOMATISÉE DÉCLENCHÉE ✦",
        autoTransmissionSub: "CV & lien Calendly envoyés · Notification instantanée transmise à Ismail",
        successCta: "TRANSMETTRE UNE AUTRE MISSION",
        errorMsg: "Échec de l'envoi. Veuillez vérifier les champs requis ou écrire directement à ismail.elkhobzi@esith.net",
      },
    },
    common: {
      back: "RETOUR AU MONDE", backPortfolio: "RETOUR AU JOURNAL", viewRepo: "VOIR REPO", viewProject: "VOIR LE PROJET",
      viewReport: "VOIR LE RAPPORT (PDF)", viewSlides: "VOIR LES SLIDES (PDF)",
      verifyBadge: "VÉRIFIER SUR CREDLY", viewPdf: "VOIR LE PDF",
      writeupSoon: "WRITEUP · BIENTÔT", githubSoon: "GITHUB · BIENTÔT",
      completed: "TERMINÉ", upcoming: "À VENIR", inProgress: "EN COURS",
      inPrep: "EN PRÉPARATION", participated: "PARTICIPÉ",
      noImage: "PAS D'APERÇU",
    },
  },
};

export type Dict = Translation;

// External links are language-independent.
export const links = {
  linkedin: "https://www.linkedin.com/in/ismail-el-khobzi",
  github: "https://github.com/elimsi",
  tryhackme: "https://tryhackme.com",
  mail: "mailto:ismail.elkhobzi@esith.net",
  x: "https://x.com",
  discord: "https://discord.com",
  ctftime: "https://ctftime.org",
  medium: "https://medium.com",
  spotify: "https://open.spotify.com",
  hackthebox: "https://app.hackthebox.com",
  repos: {
    othello: "https://github.com/elimsi/AI-Othello-Game-System",
    pathfinding: "https://github.com/elimsi/Path-Finding",
    satellite: "https://github.com/elimsi",
    campusops: "https://github.com/elimsi",
    dgi: "https://github.com/elimsi",
    factory_ics: "https://github.com/elimsi/3d_factory_ICS",
  },
  live: {
    othello: "/docs/Intelligence_Artificielle_et_Jeu_Othello.pdf",
    pathfinding: "/docs/Optimisation_trajet_algorithmes_TIPE.pdf",
    battery_report: "/docs/Analyse_fiabilite_batterie_smartphone.pdf",
    cih_report: "/docs/Rapport_etude_methodologie_enquete_CIH.pdf",
    cih_slides: "/docs/Etude_methodologie_enquete_CIH.pdf",
  },
  certificates: {
    apiSecurityCredly: "https://www.credly.com/badges/212c39cc-175b-468d-9b0c-d3dde23d9900",
    apiSecurityPdf: "/docs/API_Security_Fundamentals_Certificate.pdf",
  },
} as const;
