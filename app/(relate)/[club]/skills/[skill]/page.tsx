import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  LuArrowLeft,
  LuArrowRight,
  LuBookOpen,
  LuCircleCheck,
  LuClock,
  LuFileCheck,
  LuTarget,
} from "react-icons/lu";

import { notFound } from "next/navigation";

import PageHero from "@/components/PageHero";
import AppEnrollCta from "@/components/skills/AppEnrollCta";
import JoinCta from "@/components/join/JoinCta";
import { getClub } from "@/lib/clubs";
import { getSkills, type SkillsCatalog } from "@/lib/skills";
import { clipText, siteMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

type Params = { club: string; skill: string };

/** Skills come from the API at request time. */
export const dynamic = "force-dynamic";

/**
 * Instructions only. The checklist itself, enrolment, evidence uploads and
 * progress live in the Relate app, so this page explains the skill well enough
 * for a visitor to decide to start it, then sends them to the app to do it.
 */

function capitalize(str: string): string {
  return str
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/-./g, (m) => m[1].toUpperCase());
}

/** PageHero keeps two short words on phones — trim long skill names. */
function shortTitle(name: string): string {
  const head = name.split(":")[0].trim();
  const words = head.split(/\s+/).slice(0, 3).join(" ");
  return words.length < name.length ? words : name;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { club, skill } = await params;
  let catalog: SkillsCatalog;
  try {
    catalog = await getSkills(club);
  } catch {
    return { title: `${capitalize(club)} Skills · Unavailable` };
  }
  const entry = catalog.getSkill(skill);
  if (!entry) return {};

  const title = `${entry.name} · ${capitalize(club)} Skill`;
  const description = clipText(
    `${entry.description ?? ""} ${entry.output ? `You walk away with ${entry.output}` : ""}`.trim(),
  );
  const canonical = `/${club}/skills/${entry.id}`;
  return siteMetadata(
    {
      title,
      description,
      openGraph: {
        type: "website",
        url: `${SITE_URL}${canonical}`,
        siteName: SITE_NAME,
        title,
        description,
      },
    },
    canonical,
  );
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { club, skill } = await params;
  let catalog: SkillsCatalog;
  try {
    catalog = await getSkills(club);
  } catch {
    return <SkillUnavailable clubSlug={club} skillId={skill} />;
  }

  const entry = catalog.getSkill(skill);
  if (!entry) notFound();

  const level = catalog.getLevel(entry.levelId);
  const targetClub = await getClub(club).catch(() => undefined);
  const clubName = targetClub?.name ?? capitalize(club);
  const allSkills = catalog.skills;
  const idx = allSkills.findIndex((s) => s.id === skill);
  const prev = idx > 0 ? allSkills[idx - 1] : undefined;
  const next = idx >= 0 && idx < allSkills.length - 1 ? allSkills[idx + 1] : undefined;
  const accent = level?.colorDark ?? targetClub?.colorDark ?? "#0fa3c4";
  const clubVars = {
    "--club-accent": targetClub?.color ?? "#13c5dd",
    "--club-accent-dark": accent,
  } as CSSProperties;
  const levels = (entry.levels ?? []).filter(Boolean);
  const hasLearningPortal =
    club === "sprout-tweens" && skill === "sprout_03_programming";
  const totalRequirements = levels.length
    ? levels.reduce((sum, l) => sum + (l.requirements?.length ?? 0), 0)
    : entry.requirements.length;
  const detail = entry.detail;
  const modules = entry.modules ?? [];

  return (
    <div style={clubVars}>
      <PageHero
        style={clubVars}
        title={entry.name}
        mobileTitle={shortTitle(entry.name)}
        titleSize="clamp(2.1rem, 9vw, 4rem)"
        tagline={`${entry.type ?? "Skill"} · ${level?.name ?? clubName}`}
        description={entry.description}
        actions={
          <>
            <Link href="#get-the-app" className="btn-pill btn-light">
              Get the app to enrol
            </Link>
            <Link href={`/${club}/skills`} className="btn-pill btn-outline-light">
              All {clubName} skills <LuArrowRight />
            </Link>
          </>
        }
        meta={[
          { label: "Level", value: level?.name ?? "—" },
          ...(entry.type ? [{ label: "Type", value: entry.type }] : []),
          { label: "Levels", value: String(levels.length || 1) },
          { label: "Club", value: clubName },
        ]}
      />

      <section id="objective" className="reveal bg-stage px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                The objective
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                {entry.output ?? entry.description ?? entry.name}
              </h2>
              {entry.output && entry.description && (
                <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
                  {entry.description}
                </p>
              )}
              <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
                You work {entry.name} across {levels.length || 1} level
                {levels.length === 1 ? "" : "s"} — {totalRequirements} things to
                prove in total. Each one is checked by your {clubName} leader and
                signed off in the Relate app.
              </p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[linear-gradient(135deg,var(--club-accent)_0%,var(--club-accent-dark)_100%)] shadow-[0_18px_42px_rgba(11,25,44,0.14)]">
              {entry.image ? (
                <Image
                  src={entry.image}
                  alt={entry.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              ) : (
                <span className="grid h-full place-items-center font-display text-6xl font-black text-white/30">
                  {entry.name[0]}
                </span>
              )}
            </div>
          </div>

          {detail?.tools?.length || detail?.appFeatures?.length ? (
            <div className="reveal mt-12 grid gap-6 md:grid-cols-2">
              {detail?.tools?.length ? (
                <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(11,25,44,0.05)]">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-ink">
                    <LuTarget className="size-4" aria-hidden="true" />
                    What you&apos;ll use
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {detail.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-line bg-alice-blue px-3 py-1 text-xs font-semibold text-navy"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {detail?.appFeatures?.length ? (
                <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(11,25,44,0.05)]">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-ink">
                    <LuCircleCheck className="size-4" aria-hidden="true" />
                    What the app gives you
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {detail.appFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-cyan/25 bg-alice-blue px-3 py-1 text-xs font-semibold text-cyan-dark"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}

          {hasLearningPortal && (
            <div className="relative mt-8 overflow-hidden bg-deep-navy p-6 text-white md:p-8">
              <span
                aria-hidden={"true"}
                className="absolute -right-12 -top-12 size-48 rounded-full bg-teal/25 blur-3xl"
              />
              <div className="relative flex flex-wrap items-center gap-5">
                <div className="min-w-0 flex-1">
                  <span className="inline-block border border-teal/50 bg-teal/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-teal-glow">
                    Ages 9–12 · 4-Year Cycle
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold">
                    The 4-Year Evolving Profile portal
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
                    Build one personal website that grows with you — HTML &amp;
                    CSS at 9, grids &amp; forms at 10, JavaScript at 11, a
                    published multi-page hub at 12. Follow curated free
                    resources, then your instructor signs off each milestone.
                  </p>
                </div>
                <Link
                  href={`/${club}/skills/${skill}/learn`}
                  className="portal-btn portal-btn-primary shrink-0 !px-5 !py-3"
                >
                  Enter the Learning Portal →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="how" className="bg-white px-5 pt-16 pb-6 sm:px-6 md:pt-24 md:pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                How the skill runs
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                Level by level, proved in the app.
              </h2>
            </div>
            <p className="mx-auto max-w-md text-center text-sm leading-relaxed text-slate-gray md:mx-0 md:text-left md:text-base">
              The full checklist for every level opens once you&apos;re enrolled
              in the app, so nothing is lost between sessions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-6 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <ol className="reveal reveal-stagger space-y-5 md:space-y-6">
            {levels.map((lvl, i) => {
              const name = lvl.name?.trim() || `Level ${lvl.levelNumber}`;
              // "Level 1" as both the eyebrow and the title reads as a stutter.
              const numbered = new RegExp(`^level\\s*${lvl.levelNumber}$`, "i").test(name);
              return (
                <li key={lvl.id} className="stagger-item">
                  <div
                    className="relative overflow-hidden rounded-3xl border border-line p-5 shadow-[0_1px_3px_rgba(11,25,44,0.05)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_rgba(11,25,44,0.12)] md:p-7"
                    style={{
                      background: `linear-gradient(150deg, ${lvl.color ?? accent}14 0%, #ffffff 72%)`,
                    }}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-0 w-1.5 select-none"
                      style={{ background: lvl.colorDark ?? lvl.color ?? accent }}
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute top-3 right-5 font-display text-6xl font-black leading-none select-none"
                      style={{ color: lvl.colorDark ?? accent, opacity: 0.1 }}
                    >
                      {i + 1}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      {!numbered && (
                        <span
                          className="text-[11px] font-bold uppercase tracking-[0.16em]"
                          style={{ color: lvl.colorDark ?? accent }}
                        >
                          Level {lvl.levelNumber}
                        </span>
                      )}
                      <span className="rounded-full bg-navy/5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy/70">
                        {lvl.requirements?.length ?? 0} to prove
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy md:text-2xl">
                      {name}
                    </h3>
                    {lvl.description ? (
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-gray md:text-base">
                        {lvl.description}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
            {levels.length === 0 && (
              <li>
                <p className="text-sm leading-relaxed text-slate-gray">
                  This skill is worked as one continuous track of{" "}
                  {totalRequirements} proved items.
                </p>
              </li>
            )}
          </ol>

          {modules.length > 0 && (
            <div className="mt-14">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                What you&apos;ll study
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">
                {modules.length} modules, each with a practical deliverable.
              </h3>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {modules.map((mod) => (
                  <article
                    key={mod.id}
                    className="rounded-3xl border border-line bg-alice-blue/60 p-5"
                  >
                    <h4 className="font-display text-base font-bold leading-snug text-navy">
                      {mod.title}
                    </h4>
                    {mod.description && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-gray">
                        {mod.description}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 text-xs font-semibold text-navy/70">
                      <span className="flex items-center gap-1.5">
                        <LuClock className="size-4" aria-hidden="true" />
                        {mod.durationMinutes} min
                      </span>
                      {mod.deliverableDescription && (
                        <span className="flex items-start gap-1.5">
                          <LuFileCheck className="mt-px size-4 shrink-0" aria-hidden="true" />
                          <span className="font-normal leading-relaxed">
                            Hands in: {mod.deliverableDescription}
                          </span>
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {(detail?.pathways?.sproutGraduate ||
            detail?.pathways?.directEntrant ||
            detail?.learningProvider) && (
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {detail?.pathways?.sproutGraduate && (
                <div className="rounded-3xl border border-line bg-white p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-ink">
                    Coming from Sprout
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-gray">
                    {detail.pathways.sproutGraduate}
                  </p>
                </div>
              )}
              {detail?.pathways?.directEntrant && (
                <div className="rounded-3xl border border-line bg-white p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-ink">
                    Direct entrant
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-gray">
                    {detail.pathways.directEntrant}
                  </p>
                </div>
              )}
              {detail?.learningProvider && (
                <div className="rounded-3xl border border-line bg-white p-5 md:col-span-2">
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-ink">
                    <LuBookOpen className="size-4" aria-hidden="true" />
                    Where the learning comes from
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-gray">
                    Your lessons and materials for {entry.name} come from{" "}
                    {detail.learningProvider}
                    {detail.learningUrl ? (
                      <>
                        .{" "}
                        <a
                          href={detail.learningUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-cyan-dark underline underline-offset-4"
                        >
                          Open the programme →
                        </a>
                      </>
                    ) : (
                      "."
                    )}
                  </p>
                </div>
              )}
            </div>
          )}

          <nav
            aria-label={"More skills"}
            className="mt-14 flex items-stretch justify-between gap-3 border-t border-line pt-6"
          >
            {prev ? (
              <Link
                href={`/${club}/skills/${prev.id}`}
                className="group min-w-0 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-alice-blue"
              >
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-gray-400">
                  <LuArrowLeft className="size-3.5" aria-hidden="true" />
                  Previous skill
                </span>
                <span className="mt-0.5 block truncate font-semibold text-navy transition-colors group-hover:text-cyan-dark">
                  {prev.name}
                </span>
              </Link>
            ) : (
              <Link
                href={`/${club}/skills`}
                className="group min-w-0 rounded-lg px-3 py-2 text-sm"
              >
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-gray-400">
                  <LuArrowLeft className="size-3.5" aria-hidden="true" />
                  All skills
                </span>
                <span className="mt-0.5 block truncate font-semibold text-navy transition-colors group-hover:text-cyan-dark">
                  {clubName}
                </span>
              </Link>
            )}
            {next ? (
              <Link
                href={`/${club}/skills/${next.id}`}
                className="group ml-auto min-w-0 rounded-lg px-3 py-2 text-right text-sm transition-colors hover:bg-alice-blue"
              >
                <span className="flex items-center justify-end gap-1.5 text-[11px] uppercase tracking-widest text-gray-400">
                  Next skill
                  <LuArrowRight className="size-3.5" aria-hidden="true" />
                </span>
                <span className="mt-0.5 block truncate font-semibold text-navy transition-colors group-hover:text-cyan-dark">
                  {next.name}
                </span>
              </Link>
            ) : (
              <JoinCta
                href={`/join?club=${club}`}
                className="group ml-auto min-w-0 rounded-lg px-3 py-2 text-right text-sm"
              >
                <span className="text-[11px] uppercase tracking-widest text-gray-400">
                  Not a member yet?
                </span>
                <span className="mt-0.5 block font-semibold text-navy transition-colors group-hover:text-cyan-dark">
                  Join {clubName} →
                </span>
              </JoinCta>
            )}
          </nav>
        </div>
      </section>

      <AppEnrollCta
        clubSlug={club}
        clubName={clubName}
        skillName={entry.name}
      />
    </div>
  );
}

function SkillUnavailable({ clubSlug, skillId }: { clubSlug: string; skillId: string }) {
  return (
    <>
      <PageHero
        title={`${capitalize(clubSlug)} Skills`}
        mobileTitle="Skills"
        tagline="Skills explained here. Skills worked in the app."
        description="Read what each skill builds and how it is signed off, then enrol in the Relate app."
        meta={[{ label: "Club", value: capitalize(clubSlug) }]}
      />

      <section className={"flex-1 px-5 py-12 bg-white sm:px-6"}>
        <div
          className={
            "max-w-xl mx-auto text-center rounded-2xl border border-red-200 bg-red-50 px-6 py-14"
          }
        >
          <p className={"text-base font-semibold text-red-700 mb-1"}>
            We couldn&apos;t load this skill.
          </p>
          <p className={"text-sm text-red-600 mb-5"}>
            The skills framework is unavailable right now — please try again
            in a moment.
          </p>
          <a
            href={`/${clubSlug}/skills/${skillId}`}
            className={
              "text-sm font-semibold text-red-700 underline underline-offset-4"
            }
          >
            Try again
          </a>
        </div>
      </section>
    </>
  );
}
