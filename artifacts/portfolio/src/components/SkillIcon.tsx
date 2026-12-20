import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";
import {
  Network, GitBranch, Layers, Route, ShieldCheck, Gauge, SquareTerminal,
  Radar, ScanEye, Crosshair, Database, FileSearch, ChartNoAxesCombined,
} from "lucide-react";
import { FaAws, FaGithub, FaJava, FaLinux, FaPython, FaWindows } from "react-icons/fa";
import {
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
];
export const programmingAI: Skill[] = [
  ["Python", FaPython, "#ffd461"], ["Java", FaJava, "#ff925d"],
  ["SQL", Database], ["Ollama", SiOllama, "#fff"], ["RAG", FileSearch],
  ["LangChain", SiLangchain, "#77dfc8"], ["Machine Learning", ChartNoAxesCombined],
];
export const platforms: Skill[] = [
  ["Microsoft Azure", VscAzure, "#47baff"], ["AWS", FaAws, "#ffb34b"],
  ["Linux", FaLinux, "#ffdc7b"], ["Windows", FaWindows, "#52b9ff"],
  ["GitHub", FaGithub, "#fff"], ["VirtualBox", SiVirtualbox, "#9ac8ed"],
  ["FastAPI", SiFastapi, "#48d9bc"], ["PostgreSQL", SiPostgresql, "#89bbed"],
];

export default function SkillIcon({ skill: [name, Icon, color] }: { skill: Skill }) {
  return (
    <li className="skill-item">
      <Icon aria-hidden="true" size={26} color={color ?? "#a7c6f5"} />
      <bdi dir="ltr">{name}</bdi>
    </li>
  );
}
