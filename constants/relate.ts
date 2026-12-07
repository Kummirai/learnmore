/** The three-pillar framework every club above Sprout is built on. */
export type RelatePillar = "Shift" | "Sanctuary" | "Connect";

export const PILLARS: RelatePillar[] = ["Shift", "Sanctuary", "Connect"];

/** Clubs whose hero tagline renders white — their accent disappears on the photo. */
export const WHITE_TAGLINE_SLUGS: ReadonlySet<string> = new Set([
  "prime",
  "surge",
  "spark",
  "anchor",
  "pulse",
  "sprout",
]);

export type RelateProgram = {
  name: string;
  blurb: string;
  detail: string;
  /** Which pillar the program sits under. Sprout programs stay ungrouped. */
  pillar?: RelatePillar;
};

export type RelateClub = {
  slug: string;
  name: string;
  group: string;
  ageRange: string;
  tagline: string;
  description: string;
  heroImage: string;
  color: string;
  colorDark: string;
  whatsappGroupLink: string;
  programs: RelateProgram[];
  parentSlug?: string;
  mission?: string;
  vision?: string;
  /** Club-specific name for each pillar (e.g. Surge's Shift pillar = "Runway"). */
  pillarLabels?: Record<RelatePillar, string>;
};

/** Group a club's programs by pillar. Clubs whose programs carry no pillar
 *  (Sprout) come back as a single unnamed group. */
export function programsByPillar(
  club: RelateClub,
): { pillar: RelatePillar | null; label: string | null; programs: RelateProgram[] }[] {
  const grouped: {
    pillar: RelatePillar | null;
    label: string | null;
    programs: RelateProgram[];
  }[] = PILLARS.map((pillar) => ({
    pillar,
    label: club.pillarLabels?.[pillar] ?? null,
    programs: club.programs.filter((p) => p.pillar === pillar),
  })).filter((g) => g.programs.length > 0);

  const ungrouped = club.programs.filter((p) => !p.pillar);
  if (ungrouped.length > 0) grouped.push({ pillar: null, label: null, programs: ungrouped });
  return grouped;
}

/** URL segment for a program name, shared by the club page links, the
 *  /[club]/[program] route and the sitemap so all three agree. */
export function programSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type RelateSport = "Football" | "Netball" | "Volleyball";

export type RelateTeam = {
  id: string;
  clubSlug: string;
  sport: RelateSport;
  name: string;
  initials: string;
  tagline: string;
  /** Squad crest — a square image carrying the club name and the sport. */
  logo?: string;
};

export type StoreCategory =
  | "All"
  | "Apparel"
  | "Sportswear"
  | "Accessories"
  | "Home & Study";

export type StoreItem = {
  id: string;
  category: Exclude<StoreCategory, "All">;
  name: string;
  price: number;
  image: string;
  blurb: string;
  offerPrice?: number;
  rating?: number;
  sizes?: string[];
  images?: string[];
  details?: string[];
};

export const STORE_CATEGORIES: StoreCategory[] = [
  "All",
  "Apparel",
  "Sportswear",
  "Accessories",
  "Home & Study",
];
