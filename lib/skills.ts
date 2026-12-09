import { API_BASE } from "@/lib/config";

/**
 * Skills framework loading — club-agnostic.
 *
 * Skills, levels and requirements come from GET /api/skills?club=<slug>
 * (rewritten to the backend by next.config so cookies stay first-party).
 * Network and HTTP failures throw so callers can render an explicit error
 * state — there is no bundled fallback anywhere in this module.
 */

export type SkillLevelId = string;

export type SkillLevel = {
  id: SkillLevelId;
  name: string;
  description?: string;
  color: string;
  colorDark: string;
  order: number;
};

export type SkillRequirement = {
  text: string;
  criteria: string[];
};

/** One level inside a single skill — the API passes the full nested copy. */
export type SkillLevelEntry = {
  id: string;
  name: string;
  levelNumber: number;
  color: string;
  colorDark: string;
  description?: string;
  /** Optional artwork for this level; falls back to the skill's own image. */
  image?: string;
  requirements: SkillRequirement[];
};

export type SkillProject = {
  title: string;
  tier: string;
  fee?: string;
};

/** Curriculum domain a module belongs to (Pulse tracks; Prime's single track). */
export type SkillTrackCategory =
  | "smart_saver"
  | "career_launch"
  | "digital_productivity"
  | "wellness_fitness";

/** One curriculum module inside a skill (spec: SkillModule). */
export type SkillModule = {
  id: string;
  trackCategory: SkillTrackCategory;
  title: string;
  description: string;
  order: number;
  durationMinutes: number;
  deliverableDescription: string;
};

/** The member's saved row for one module (spec: MemberModuleProgress). */
export type ModuleProgress = {
  id?: string;
  skillId?: string;
  moduleId: string;
  completed: boolean;
  completedAt?: string | null;
  deliverableSubmitted: boolean;
  deliverableUrl?: string | null;
  updatedAt?: string;
};

/** Static widget content for the skill detail page (member state is derived at runtime). */
export type SkillDetail = {
  /** Tools the member uses — shown as chips in the overview. */
  tools?: string[];
  /** Curriculum provider shown in the learning tracker. */
  learningProvider?: string;
  /** External course URL the member learns from (e.g. the free Cisco NetAcad programme). */
  learningUrl?: string;
  /** In-app features that support this skill — chips in the overview card. */
  appFeatures?: string[];
  /** Entry routes for the skill — rendered as the "Your pathway" card. */
  pathways?: {
    sproutGraduate?: string;
    directEntrant?: string;
  };
  /** Paid Relate Projects — order matches the skill's "Relate Projects" level requirements. */
  projects?: SkillProject[];
  /** Display copy for the project board's unlock rule. */
  unlockRule?: string;
  /** Requirement text (Learning level) that must complete before Tier 2+ projects unlock. */
  unlockAfter?: string;
  /** Launch Fund goal shown in the savings widget. */
  launchFund?: {
    goalName?: string;
    targetAmount?: number;
    autoRouting?: string;
    disbursementRule?: string;
  };
};

export type Skill = {
  id: string;
  name: string;
  description?: string;
  clubSlug: string;
  levelId: SkillLevelId;
  icon?: string;
  /** Royalty-free photo shown on the skill card. */
  image?: string;
  color?: string;
  /** Compulsory skills every club member takes; the rest are electives. */
  type?: "Compulsory" | "Elective";
  /** Ultimate deliverable of the skill — rendered as the output callout. */
  output?: string;
  /** Widget content for the skill detail page. */
  detail?: SkillDetail;
  /** Curriculum modules — progress tracked per module (see ModuleProgress). */
  modules?: SkillModule[];
  requirements: SkillRequirement[];
  /** All levels of this skill, in order (the API passes the full nested copy). */
  levels: SkillLevelEntry[];
};

/** One lesson of a lesson-based skill, as the public outline exposes it. */
export type SkillLesson = {
  order: number;
  month: number;
  title: string;
  status: "published" | "coming_soon";
  task: { title: string; instruction: string } | null;
};

export type SkillProgress = {
  checks: boolean[];
  criteria?: boolean[][];
  status: "not_started" | "in_progress" | "complete";
  enrolledAt?: string | null;
  updatedAt?: string;
  completedAt?: string | null;
};

/** One loaded skills catalog plus the lookups every skills view needs. */
export type SkillsCatalog = {
  clubSlug: string;
  clubName: string;
  clubColor: string;
  clubColorDark: string;
  skills: Skill[];
  levels: SkillLevel[];
  levelById: Record<SkillLevelId, SkillLevel>;
  count: number;
  getSkill(skillId: string): Skill | undefined;
  getLevel(levelId: SkillLevelId): SkillLevel | undefined;
  skillsByLevel(levelId: SkillLevelId): Skill[];
};

/** Shape-checks the API payload and wires the derived lookups onto it. */
function buildSkillsCatalog(raw: unknown, clubSlug: string, clubName: string): SkillsCatalog {
  const payload = raw as {
    club?: { slug?: string; name?: string; color?: string; colorDark?: string };
    levels?: unknown;
    skills?: unknown;
    skillCount?: unknown;
  } | null;

  if (!payload || !Array.isArray(payload.levels) || !Array.isArray(payload.skills)) {
    throw new Error("unexpected skills payload");
  }

  const levels = payload.levels as SkillLevel[];
  const skills = payload.skills as Skill[];
  const levelById = Object.fromEntries(
    levels.map((l) => [l.id, l]),
  ) as Record<SkillLevelId, SkillLevel>;

  const sortedLevels = [...levels].sort((a, b) => a.order - b.order);
  const sortedSkills = [...skills].sort((a, b) => {
    const la = levelById[a.levelId];
    const lb = levelById[b.levelId];
    const ao = la?.order ?? 0;
    const bo = lb?.order ?? 0;
    if (ao !== bo) return ao - bo;
    return a.name.localeCompare(b.name);
  });

  const count = typeof payload.skillCount === "number"
    ? payload.skillCount
    : sortedSkills.length;

  return {
    clubSlug: payload.club?.slug ?? clubSlug,
    clubName: payload.club?.name ?? clubName,
    clubColor: payload.club?.color ?? "#13c5dd",
    clubColorDark: payload.club?.colorDark ?? "#0fa3c4",
    skills: sortedSkills,
    levels: sortedLevels,
    levelById,
    count,
    getSkill(skillId) {
      return sortedSkills.find((s) => s.id === skillId);
    },
    getLevel(levelId) {
      return levelById[levelId];
    },
    skillsByLevel(levelId) {
      return sortedSkills.filter((s) => s.levelId === levelId);
    },
  };
}

/** Server-side skills catalog for a specific club. */
export async function getSkills(clubSlug: string): Promise<SkillsCatalog> {
  const clubName = clubSlug
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/-./g, (m) => m[1].toUpperCase());
  const res = await fetch(`${API_BASE}/api/skills?club=${encodeURIComponent(clubSlug)}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`skills api ${res.status}`);
  return buildSkillsCatalog(await res.json(), clubSlug, clubName);
}

/** Shared request behind every client consumer — one fetch per page load. */
const skillsRequestMap: Record<string, Promise<SkillsCatalog>> = {};

/**
 * Client-side load over the relative /api path (rewritten by next.config).
 * The settled promise — success or failure — is cached at module level, so a
 * failed catalog load surfaces `error` once for every component on the page
 * instead of retrying per mount.
 */
export function loadSkills(clubSlug: string): Promise<SkillsCatalog> {
  if (!skillsRequestMap[clubSlug]) {
    skillsRequestMap[clubSlug] = (async () => {
      const res = await fetch(`/api/skills?club=${encodeURIComponent(clubSlug)}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`skills api ${res.status}`);
      const clubName = clubSlug
        .replace(/^./, (c) => c.toUpperCase())
        .replace(/-./g, (m) => m[1].toUpperCase());
      return buildSkillsCatalog(await res.json(), clubSlug, clubName);
    })();
  }
  return skillsRequestMap[clubSlug];
}
