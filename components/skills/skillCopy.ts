import type { IconType } from "react-icons";
import {
  LuBriefcaseMedical,
  LuCalculator,
  LuChartBar,
  LuClock,
  LuCode,
  LuCompass,
  LuDumbbell,
  LuFileText,
  LuHandshake,
  LuHeart,
  LuLaptop,
  LuLeaf,
  LuMessagesSquare,
  LuPalette,
  LuSparkles,
  LuStar,
  LuTarget,
  LuTrendingUp,
  LuUtensils,
  LuUsers,
  LuVideo,
  LuWallet,
} from "react-icons/lu";

import type { Skill, SkillLevelEntry } from "@/lib/skills";

/** Shared copy/formatting helpers for the public skills pages. */

/** Catalogue icon names (Ionicons) mapped onto the site's Lucide set. */
const SKILL_ICONS: Record<string, IconType> = {
  calculator: LuCalculator,
  chatbubbles: LuMessagesSquare,
  "code-slash": LuCode,
  "color-palette": LuPalette,
  compass: LuCompass,
  document: LuFileText,
  "document-text": LuFileText,
  fitness: LuDumbbell,
  handshake: LuHandshake,
  heart: LuHeart,
  laptop: LuLaptop,
  leaf: LuLeaf,
  medkit: LuBriefcaseMedical,
  people: LuUsers,
  restaurant: LuUtensils,
  spiritual: LuSparkles,
  star: LuStar,
  "stats-chart": LuChartBar,
  time: LuClock,
  "trending-up": LuTrendingUp,
  videocam: LuVideo,
  wallet: LuWallet,
};

export function skillIcon(icon?: string): IconType {
  return (icon && SKILL_ICONS[icon]) || LuTarget;
}

export function capitalize(str: string): string {
  return str
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/-./g, (m) => m[1].toUpperCase());
}

/** PageHero keeps two short words on phones — trim long skill names. */
export function shortTitle(name: string): string {
  const head = name.split(":")[0].trim();
  return head.split(/\s+/).slice(0, 3).join(" ");
}

/** Education-page tint for a club/level colour. */
export function levelTint(color: string): string {
  return `linear-gradient(150deg, ${color}14 0%, #ffffff 72%)`;
}

export function lowerFirst(str: string): string {
  return str.charAt(0).toLowerCase() + str.slice(1);
}

/** "Level 1" as both the eyebrow and the title reads as a stutter. */
export function isNumberedName(name: string, levelNumber: number): boolean {
  return new RegExp(`^level\\s*${levelNumber}$`, "i").test(name.trim());
}

export function levelRequirementCount(level?: SkillLevelEntry): number {
  return level?.requirements?.filter((r) => r.text)?.length ?? 0;
}

export function levelCriteriaCount(level?: SkillLevelEntry): number {
  return (level?.requirements ?? []).reduce(
    (sum, r) => sum + (r.criteria?.length ?? 0),
    0,
  );
}

/** Requirements a skill asks across every one of its levels. */
export function skillRequirementCount(skill: Skill): number {
  const levels = skill.levels ?? [];
  if (levels.length) {
    return levels.reduce((sum, l) => sum + levelRequirementCount(l), 0);
  }
  return (skill.requirements ?? []).filter((r) => r.text).length;
}

export function skillCriteriaCount(skill: Skill): number {
  const levels = skill.levels ?? [];
  if (levels.length) {
    return levels.reduce((sum, l) => sum + levelCriteriaCount(l), 0);
  }
  return (skill.requirements ?? []).reduce(
    (sum, r) => sum + (r.criteria?.length ?? 0),
    0,
  );
}
