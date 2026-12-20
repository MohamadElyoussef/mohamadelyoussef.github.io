import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";
import {
  Network, GitBranch, Layers, Route, ShieldCheck, Gauge, SquareTerminal,
  Radar, ScanEye, Crosshair, Database, FileSearch, ChartNoAxesCombined,
} from "lucide-react";
import { FaAws, FaGithub, FaJava, FaLinux, FaPython, FaWindows } from "react-icons/fa";
import {
  SiJavascript, SiTypescript, SiHtml5, SiCss, SiReact, SiNextdotjs, SiTailwindcss, SiKotlin, SiReactquery, SiFramer, SiLeaflet, SiNodedotjs, SiHono, SiGit, SiGithubactions, SiDocker, SiVite, SiWebpack, SiVitest, SiEslint, SiPrettier, SiVercel, SiNpm, SiPnpm, SiPandas, SiScikitlearn, SiAnthropic, SiGooglegemini, SiSqlite,
  SiBurpsuite, SiCisco, SiFastapi, SiKalilinux, SiLangchain, SiMetasploit,
  SiOllama, SiPostgresql, SiVirtualbox, SiWireshark,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

export type Skill = [name: string, icon: IconType | LucideIcon, color?: string];

export const networking: Skill[] = [
  ["Cisco IOS CLI", SquareTerminal], ["Cisco Packet Tracer", SiCisco, "#47c8ed"],
  ["Wireshark", SiWireshark, "#58baff"], ["TCP/IP & OSI", Network],
  ["Subnetting & VLSM", GitBranch], ["VLANs", Layers],
  ["Routing & Switching", Route], ["HSRP", ShieldCheck], ["QoS", Gauge],
];
export const securityTools: Skill[] = [
  ["Kali Linux", SiKalilinux, "#73b2ff"], ["Burp Suite", SiBurpsuite, "#ff915c"],
  ["Metasploit", SiMetasploit, "#73b2ff"], ["Nmap", Radar],
  ["Nessus", ScanEye], ["MITRE ATT&CK", Crosshair],
  ["Scapy", Network], ["Anomaly Detection", Radar],
];
export const programmingAI: Skill[] = [
  ["Python", FaPython, "#ffd461"], ["Java", FaJava, "#ff925d"],
  ["SQL", Database], ["Ollama", SiOllama, "#fff"], ["RAG", FileSearch],
  ["LangChain", SiLangchain, "#77dfc8"], ["Machine Learning", ChartNoAxesCombined],
  ["pandas", SiPandas], ["scikit-learn", SiScikitlearn, "#ffb466"], ["XGBoost", ChartNoAxesCombined], ["NLTK", FileSearch], ["TF-IDF", Layers], ["Naive Bayes", Network], ["BM25", FileSearch], ["Embeddings", Layers], ["Claude API", SiAnthropic, "#ffab83"], ["Gemini API", SiGooglegemini, "#83baff"],
];
export const platforms: Skill[] = [
  ["Microsoft Azure", VscAzure, "#47baff"], ["AWS", FaAws, "#ffb34b"],
  ["Linux", FaLinux, "#ffdc7b"], ["Windows", FaWindows, "#52b9ff"],
  ["GitHub", FaGithub, "#fff"], ["VirtualBox", SiVirtualbox, "#9ac8ed"],
  ["FastAPI", SiFastapi, "#48d9bc"], ["PostgreSQL", SiPostgresql, "#89bbed"],
  ["SQLite", SiSqlite], ["Chroma", Database],
];

export default function SkillIcon({ skill: [name, Icon, color] }: { skill: Skill }) {
  return (
    <li className="skill-item">
      <Icon aria-hidden="true" size={26} color={color ?? "#a7c6f5"} />
      <bdi dir="ltr">{name}</bdi>
    </li>
  );
}

export const webTools: Skill[] = [
  ["JavaScript", SiJavascript, "#f7db50"], ["TypeScript", SiTypescript, "#64adff"],
  ["HTML5", SiHtml5, "#ff8856"], ["CSS", SiCss, "#a888ed"],
  ["React", SiReact, "#61dafb"], ["Next.js", SiNextdotjs, "#fff"],
  ["Tailwind CSS", SiTailwindcss, "#43ccff"], ["Kotlin/JS", SiKotlin, "#c194ff"],
  ["Zustand", Layers], ["TanStack Query", SiReactquery, "#fb8080"],
  ["Motion", SiFramer], ["Leaflet", SiLeaflet, "#94d966"],
  ["Node.js", SiNodedotjs, "#91cf70"], ["Hono", SiHono, "#ff8a52"],
  ["REST APIs", Network], ["IndexedDB", Database],
];
export const devTools: Skill[] = [
  ["Git", SiGit, "#ff8269"], ["GitHub Actions", SiGithubactions, "#78bcff"],
  ["Docker", SiDocker, "#49baff"], ["Docker Compose", SiDocker, "#66d2ff"],
  ["Vite", SiVite, "#b695ff"], ["Webpack", SiWebpack, "#83d3ff"],
  ["Playwright", ScanEye], ["Vitest", SiVitest, "#acd662"],
  ["ESLint", SiEslint, "#ab9afe"], ["Prettier", SiPrettier, "#ffb466"],
  ["Vercel", SiVercel, "#fff"], ["GitHub Pages", FaGithub, "#fff"],
  ["npm", SiNpm, "#ff7373"], ["pnpm", SiPnpm, "#ffbf62"],
];
