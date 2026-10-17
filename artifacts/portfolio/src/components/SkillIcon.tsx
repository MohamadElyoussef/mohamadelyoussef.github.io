import { useState, useCallback } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Network, GitBranch, Layers, Route, ShieldCheck, Gauge, SquareTerminal, Workflow, Waves,
  Terminal, Radar, ShieldAlert, Bug, ScanEye, Crosshair,
  Code2, Coffee, Database, BrainCircuit, FileSearch, Link2, ChartNoAxesCombined,
  Command, PanelsTopLeft, CloudCog, Github, Box, Zap, ServerCog, CircleHelp,
} from "lucide-react";

interface SkillIconProps {
  name: string;
  icon: string;
  color?: string;
}

const skillIcons: Record<string, LucideIcon> = {
  network: Network,
  branch: GitBranch,
  layers: Layers,
  route: Route,
  "shield-check": ShieldCheck,
  gauge: Gauge,
  "square-terminal": SquareTerminal,
  workflow: Workflow,
  waves: Waves,
  terminal: Terminal,
  radar: Radar,
  "shield-alert": ShieldAlert,
  bug: Bug,
  "scan-eye": ScanEye,
  crosshair: Crosshair,
  code: Code2,
  coffee: Coffee,
  database: Database,
  brain: BrainCircuit,
  "file-search": FileSearch,
  link: Link2,
  chart: ChartNoAxesCombined,
  command: Command,
  panels: PanelsTopLeft,
  "cloud-cog": CloudCog,
  github: Github,
  box: Box,
  zap: Zap,
  "server-cog": ServerCog,
};

export default function SkillIcon({ name, icon, color = "#60a5fa" }: SkillIconProps) {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);
  const Icon = skillIcons[icon] ?? CircleHelp;

  const handleClick = useCallback(() => {
    if (animating) return;
    setAnimating(true);
    setVisible(true);
    setTimeout(() => {
      setVisible(false);
      setTimeout(() => setAnimating(false), 300);
    }, 1800);
  }, [animating]);

  return (
    <button
      type="button"
      aria-label={name}
      className={`skill-icon-btn ${visible ? "tooltip-visible" : ""}`}
      onClick={handleClick}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => { if (!animating) setVisible(false); }}
      onFocus={() => setVisible(true)}
      onBlur={() => { if (!animating) setVisible(false); }}
      style={{ "--skill-color": color } as React.CSSProperties}
    >
      <span className="skill-tooltip" aria-hidden="true">{name}</span>
      <span className="skill-icon-glyph" aria-hidden="true">
        <Icon size={30} strokeWidth={1.8} />
      </span>
      <span className="skill-icon-status" aria-hidden="true" />
    </button>
  );
}
