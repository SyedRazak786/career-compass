import {
  BarChart3, BookOpen, BrainCircuit, Briefcase, Clock, Cloud, Code2, Compass,
  FlaskConical, Heart, Layers, Megaphone, PenTool, ShieldCheck, Zap,
} from 'lucide-react';

/** Explicit icon map (keeps the bundle small) + safe fallback. */
const ICON_MAP = {
  BarChart3, BookOpen, BrainCircuit, Briefcase, Clock, Cloud, Code2, Compass,
  FlaskConical, Heart, Layers, Megaphone, PenTool, ShieldCheck, Zap,
};

export default function CareerIcon({ name, className = 'h-6 w-6', ...props }) {
  const Icon = ICON_MAP[name] || Compass;
  return <Icon className={className} {...props} />;
}
