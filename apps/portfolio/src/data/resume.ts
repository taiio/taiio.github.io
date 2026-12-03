/**
 * THE content of the resume. Edit this file; nothing else holds personal data.
 * Source: CV_Pham_Khanh_Tai-Backend.pdf. Edit here; the terminal page reads nothing else about you.
 * Projects are not listed here: they come from each app's app.json (see lib/registry.ts).
 */
export interface Role { company: string; role: string; period: string; bullets: string[] }
export interface SkillGroup { label: string; items: string[] }
export interface Education { school: string; degree: string; period: string }
export interface Resume {
  name: string;
  title: string;
  location: string;
  summary: string;
  about: string[];
  email: string;
  links: { label: string; href: string }[];
  experience: Role[];
  skills: SkillGroup[];
  education: Education[];
}

export const resume: Resume = {
  name: "Tai Pham",
  title: "Senior Software Engineer, Backend",
  location: "Ho Chi Minh City, Vietnam",
  summary: "Backend engineer building bookkeeping, reconciliation and ledger systems for digital-asset trading and custody.",
  about: [
    "I design and run the money-critical core of crypto platforms: double-entry ledgers, bookkeeping and reconciliation across 30+ blockchain networks, where every transaction must be correct, idempotent and recoverable.",
    "Before that I built custody and exchange bookkeeping at Hex Trust, game and aviation services as a freelancer, and school portals at EXE Corp. I work with SRE and Operations on production incidents and root-cause analysis, and I like owning a system end to end.",
  ],
  email: "pktai.iot@gmail.com",
  links: [{ label: "GitHub", href: "https://github.com/taiio" }],
  experience: [
    {
      company: "Freelance",
      role: "Senior Software Engineer, Backend",
      period: "Aug 2024 - Present",
      bullets: [
        "Digital asset trading infrastructure: primary developer of a reusable bookkeeping and reconciliation platform, 300K-500K ledger transactions a day across 30+ blockchain networks and 50+ trading pairs.",
        "Built a double-entry, state-driven posting engine (trading fees, settlement, transfers, reconciliation, failure recovery) with deterministic, idempotent state transitions.",
        "Moved the ledger from database-centric to an in-memory account state engine: ~1K to 15K+ TPS at the state-application stage, with fewer database operations, narrower atomic scope and asynchronous persistence.",
        "Tech: Node.js, Rust, PostgreSQL, gRPC, Kafka. 96% test coverage on core flows.",
      ],
    },
    {
      company: "Hex Trust",
      role: "Software Engineer, Backend",
      period: "Nov 2021 - Jun 2023",
      bullets: [
        "Hexsafe 1.0 (custody): owned the core bookkeeping service across 20+ blockchain networks, $5B+ AUC and 300+ assets (2022), keeping cross-chain ledgers consistent.",
        "Built recovery tools (balance adjustment, transaction reversal, replay) used to fix inconsistencies during critical incidents; integrated Chainalysis AML screening and batch withdrawals with Disperse.",
        "Hex Trust Markets (exchange): owned the bookkeeping service (USD fiat; Expense, Cash/Treasury, Trading and Revenue books), made it horizontally scalable, 97% coverage on core flows.",
        "Hexsafe 2.0 and Gryfyn: designed reconciliation that compares on-chain balances with internal records and cut manual investigation of balance discrepancies to 5-15 minutes.",
        "Ran root-cause analysis and recovery with SRE and Operations within SOC 1 / SOC 2 Type I audit scope.",
        "Tech: Node.js, TypeScript, Go, MySQL (Binlog), PostgreSQL, gRPC, Kafka, Redis, Docker, GitLab, Snyk.",
      ],
    },
    {
      company: "Freelance",
      role: "Software Engineer, Frontend & Backend",
      period: "Aug 2020 - Oct 2021",
      bullets: [
        "Game services: implemented boss-fight damage and RNG reward payout; worker threads and local caching of random numbers raised capacity from 160 to 190 CCU (~19%); fixed a reward bug that had gone unnoticed for over a year.",
        "Aviation services: built a passenger re-accommodation service (CS handling time from hours to under 5 minutes) plus an admin panel and a notification system sending thousands of SMS and emails a minute.",
        "Tech: Node.js, React, TypeScript, WebSocket, Kafka, Redis.",
      ],
    },
    {
      company: "EXE Corp",
      role: "Software Engineer, Frontend & Backend",
      period: "Oct 2018 - Jul 2020",
      bullets: [
        "Vietnam Australia International School: parent portal backend (3 services), i18n, dependency and authentication upgrades that fixed vulnerabilities including SQL injection risks.",
        "Australian International School Vietnam (6 services): parent-teacher conference booking, so parents self-schedule against teachers' free slots.",
        "Tech: Node.js, NestJS, React, Angular, TypeScript, RabbitMQ, Docker.",
      ],
    },
  ],
  skills: [
    { label: "Languages", items: ["TypeScript", "Go", "JavaScript (ES6+)", "SQL", "Rust", "Python"] },
    { label: "Backend", items: ["Node.js", "NestJS", "Express.js"] },
    { label: "APIs", items: ["REST", "gRPC", "JSON-RPC", "WebSocket", "HTTP/S", "TCP"] },
    { label: "Data", items: ["PostgreSQL", "MySQL (Binlog)", "Redis", "Kafka"] },
    { label: "DevOps", items: ["Docker", "Git", "CI/CD", "Snyk"] },
    { label: "Architecture", items: ["Distributed systems", "Microservices", "Event-driven (outbox/inbox)", "Fault-tolerant design"] },
    { label: "Domain", items: ["Financial ledger", "Bookkeeping", "Reconciliation", "AML screening (Chainalysis)", "Multi-chain integration"] },
    { label: "Spoken", items: ["Vietnamese (native)", "English (professional)"] },
  ],
  education: [
    { school: "University of Information Technology", degree: "Information Technology", period: "2023 - 2025" },
    { school: "University of Science", degree: "Information Technology", period: "2015 - 2018" },
  ],
};
