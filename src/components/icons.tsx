import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Copy,
  FileText,
  Heart,
  HeartPulse,
  Languages,
  MapPin,
  Menu,
  Microscope,
  MoveUpRight,
  Phone,
  Pill,
  Play,
  Plus,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from "lucide-react";

const icons = {
  arrow: ArrowRight,
  diagonal: ArrowUpRight,
  down: ArrowDown,
  calendar: CalendarDays,
  check: Check,
  chevron: ChevronDown,
  next: ChevronRight,
  clock: Clock3,
  copy: Copy,
  document: FileText,
  heart: Heart,
  pulse: HeartPulse,
  language: Languages,
  location: MapPin,
  menu: Menu,
  microscope: Microscope,
  external: MoveUpRight,
  phone: Phone,
  pill: Pill,
  play: Play,
  plus: Plus,
  scan: ScanLine,
  search: Search,
  shield: ShieldCheck,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  users: Users,
  close: X,
};
export type IconName = keyof typeof icons;
export function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const Component = icons[name];
  return <Component size={size} strokeWidth={1.7} className={className} aria-hidden="true" />;
}
