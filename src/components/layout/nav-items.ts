import {
  BriefcaseBusiness,
  Home,
  Lightbulb,
  Newspaper,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export const APP_NAV: NavItem[] = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/story", label: "Story", icon: Sparkles },
  { href: "/ideas", label: "Grow", icon: Lightbulb },
  { href: "/deals", label: "Deals", icon: BriefcaseBusiness },
  { href: "/media-kit", label: "Media kit", icon: Newspaper },
];
