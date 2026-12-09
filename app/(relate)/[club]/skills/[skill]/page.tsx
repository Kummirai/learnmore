import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  LuArrowLeft,
  LuArrowRight,
  LuBookOpen,
  LuCircleCheck,
  LuClock,
  LuExternalLink,
  LuFileCheck,
  LuLayers,
  LuTarget,
  LuUsers,
  LuWrench,
} from "react-icons/lu";

import { notFound } from "next/navigation";

import PageHero from "@/components/PageHero";
import AppEnrollCta from "@/components/skills/AppEnrollCta";
import SkillPhoto from "@/components/skills/SkillPhoto";
import JoinCta from "@/components/join/JoinCta";
import { getClub } from "@/lib/clubs";
import {
  getSkills,
  type SkillRequirement,
  type SkillsCatalog,
} from "@/lib/skills";
import { getSkillObjective } from "@/lib/skillObjectives";
import { clipText, siteMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHITE_TAGLINE_SLUGS } from "@/constants/relate";
import {
  capitalize,
  isNumberedName,
  levelRequirementCount,
  levelTint,
  lowerFirst,
  shortTitle,
  skillIcon,
} from "@/components/skills/skillCopy";

type Params = { club: string; skill: string };

/** Skills come from the API at request time. */
export const dynamic = "force-dynamic";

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
    `${entry.description ?? ""} ${entry.output ? `You walk away with ${lowerFirst(entry.output)}` : ""}`.trim(),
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
  const levels = entry.levels ?? [];
  const detail = entry.detail;
  const modules = entry.modules ?? [];
  const objective = getSkillObjective(entry.id);
  const Icon = skillIcon(entry.icon);
  const hasLearningPortal = club === "sprout-tweens" && skill === "sprout_03_programming";

  return (
    <div style={clubVars}>
      <PageHero
        bgImage={entry.image ?? targetClub?.heroImage}
        style={clubVars}
        title={entry.name}
        mobileTitle={shortTitle(entry.name)}
        titleSize="clamp(2.4rem, 12vw, 4.4rem)"
        tagline="Every requirement, in plain words."
        taglineWhite={WHITE_TAGLINE_SLUGS.has(club)}
        description={entry.description}
        actions={
          <>
            <Link href="#instructions" className="btn-pill btn-light">
              Read the instructions
            </Link>
            <Link href={`/${club}/skills`} className="btn-pill btn-outline-light">
              All {clubName} skills <LuArrowRight />
            </Link>
          </>
        }
      />

      {objective && (
        <section
          id="objective"
          className="reveal bg-stage px-5 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto max-w-3xl text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
              The objective
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
              {objective.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
              {objective.body}
            </p>
          </div>
        </section>
      )}

      {hasLearningPortal && (
        <section className="bg-stage px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden bg-deep-navy p-6 text-white md:p-8">
              <span
                aria-hidden={"true"}
                className="absolute -right-12 -top-12 size-48 rounded-full bg-teal/25 blur-3xl"
              />
              <div className="relative flex flex-wrap items-center gap-5">
                <div className="min-w-0 flex-1">
                  <span className="inline-block border border-teal/50 bg-teal/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-teal-glow">
                    Ages 9–12 · 4-Year Cycle
                  </span>
                  <h2 className="mt-3 font-display text-xl font-bold">
                    The 4-Year Evolving Profile portal
                  </h2>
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
          </div>
        </section>
      )}

      <section id="instructions" className="bg-white px-5 pt-16 pb-6 sm:px-6 md:pt-24 md:pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                The instructions
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                How you go about it.
              </h2>
            </div>
            <p className="mx-auto max-w-md text-center text-sm leading-relaxed text-slate-gray md:mx-0 md:text-left md:text-base">
              The same list your leader works from, level by level. The ticks
              happen in the app — the reading does not have to.
            </p>
          </div>
        </div>
      </section>

      {levels.map((lvl, i) => {
        const name = lvl.name?.trim() || `Level ${lvl.levelNumber}`;
        const numbered = isNumberedName(name, lvl.levelNumber);
        const color = lvl.color ?? accent;
        const ink = lvl.colorDark ?? lvl.color ?? accent;
        const requirements = (lvl.requirements ?? []).filter((r) => r.text);
        const imageRight = i % 2 === 1;
        /** Long checklists run full width in two columns so the band stays short. */
        const wide = requirements.length >= 4;
        const list = (
          <ol
            className={
              wide
                ? "mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2"
                : "mt-6 space-y-4 text-left"
            }
          >
            {requirements.map((req, ri) => (
              <RequirementItem
                key={`${lvl.id}-${ri}`}
                req={req}
                ink={ink}
                order={ri + 1}
              />
            ))}
          </ol>
        );
        const heading = (
          <div className="reveal text-center md:text-left">
            <div className="flex items-baseline justify-center gap-4 md:justify-start">
              <span
                className="font-display text-4xl font-black leading-none md:text-5xl"
                style={{ color: ink, opacity: 0.22 }}
              >
                {String(lvl.levelNumber ?? i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 text-left">
                {!numbered && (
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.2em]"
                    style={{ color: ink }}
                  >
                    Level {lvl.levelNumber}
                  </p>
                )}
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-navy md:text-4xl">
                  {name}
                </h3>
              </div>
              <span className="ml-auto whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 md:ml-0">
                {levelRequirementCount(lvl)} to prove
              </span>
            </div>

            {lvl.description ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-gray md:text-base">
                {lvl.description}
              </p>
            ) : null}

            {!wide && (
              <>
                {list}
                <p className="mt-6 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 md:justify-start">
                  <LuFileCheck className="size-4" aria-hidden="true" />
                  Your leader signs these off
                </p>
              </>
            )}
          </div>
        );
        const photo = (
          <div
            className={`reveal relative overflow-hidden rounded-xl shadow-[0_18px_42px_rgba(11,25,44,0.14)] ${
              wide ? "aspect-[16/10] md:aspect-[3/2]" : "aspect-[4/3]"
            } ${imageRight ? "md:order-2" : ""}`}
          >
            <SkillPhoto
              skill={entry}
              fallback={name}
              image={lvl.image}
              alt={`${entry.name} — ${name}`}
            />
            <span
              className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-2xl text-xl text-white shadow-sm"
              style={{
                background: `linear-gradient(135deg, ${color} 0%, ${ink} 100%)`,
              }}
            >
              <Icon />
            </span>
          </div>
        );

        return (
          <section
            key={lvl.id}
            className="px-5 py-12 sm:px-6 md:py-16"
            style={{ background: levelTint(color) }}
          >
            <div className="mx-auto max-w-6xl">
              <div
                className={`grid items-center gap-8 md:gap-14 ${
                  wide ? "md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]" : "md:grid-cols-2"
                }`}
              >
                {photo}
                {heading}
              </div>

              {wide && (
                <>
                  {list}
                  <p className="mt-7 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 md:justify-start">
                    <LuFileCheck className="size-4" aria-hidden="true" />
                    Your leader signs these off
                  </p>
                </>
              )}
            </div>
          </section>
        );
      })}

      {levels.length === 0 && (
        <section className="bg-white px-5 pb-16 sm:px-6 md:pb-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm leading-relaxed text-slate-gray">
              {entry.name} is worked as one continuous track of{" "}
              {entry.requirements?.length ?? 0} proved items.
            </p>
          </div>
        </section>
      )}

      {(detail?.tools?.length ||
        detail?.appFeatures?.length ||
        detail?.learningProvider ||
        detail?.pathways?.sproutGraduate ||
        detail?.pathways?.directEntrant ||
        detail?.projects?.length ||
        modules.length > 0) && (
        <section id="tools" className="bg-stage px-5 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                What the skill is made of
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                Tools, lessons and people.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {detail?.tools?.length ? (
                <ChipCard
                  icon={LuWrench}
                  eyebrow="What you use"
                  chips={detail.tools}
                />
              ) : null}
              {detail?.appFeatures?.length ? (
                <ChipCard
                  icon={LuLayers}
                  eyebrow="In the app"
                  chips={detail.appFeatures}
                  tone="accent"
                />
              ) : null}

              {(detail?.learningProvider || detail?.learningUrl) && (
                <div className="rounded-3xl border border-line bg-white p-6">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-ink">
                    <LuBookOpen className="size-4" aria-hidden="true" />
                    Where the learning comes from
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-gray">
                    Your lessons and materials for {entry.name} come from{" "}
                    {detail.learningProvider ?? "your club's curriculum"}
                    {detail.learningUrl ? (
                      <>
                        .{" "}
                        <a
                          href={detail.learningUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-cyan-dark underline underline-offset-4"
                        >
                          Open the programme
                          <LuExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      </>
                    ) : (
                      "."
                    )}
                  </p>
                </div>
              )}

              {(detail?.pathways?.sproutGraduate || detail?.pathways?.directEntrant) && (
                <div className="rounded-3xl border border-line bg-white p-6">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-ink">
                    <LuUsers className="size-4" aria-hidden="true" />
                    How you enter
                  </p>
                  {detail.pathways.sproutGraduate && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-gray">
                      <span className="font-semibold text-navy">
                        Coming from Sprout:{" "}
                      </span>
                      {detail.pathways.sproutGraduate}
                    </p>
                  )}
                  {detail.pathways.directEntrant && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-gray">
                      <span className="font-semibold text-navy">Direct entrant: </span>
                      {detail.pathways.directEntrant}
                    </p>
                  )}
                </div>
              )}
            </div>

            {modules.length > 0 && (
              <div className="mt-12">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                  The curriculum
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">
                  {modules.length} modules, each with something to hand in.
                </h3>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {modules.map((mod, mi) => (
                    <article
                      key={mod.id}
                      className="rounded-3xl border border-line bg-white p-5"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="grid size-8 shrink-0 place-items-center rounded-full bg-alice-blue text-xs font-bold text-cyan-dark"
                        >
                          {mi + 1}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-bold leading-snug text-navy">
                            {mod.title}
                          </h4>
                          {mod.description && (
                            <p className="mt-2 text-sm leading-relaxed text-slate-gray">
                              {mod.description}
                            </p>
                          )}
                        </div>
                      </div>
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

            {detail?.projects?.length ? (
              <div className="mt-12">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                  Relate Projects
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">
                  Paid work once you are signed off.
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-gray md:text-base">
                  {detail.unlockRule ??
                    "Projects unlock as you prove the learning requirements."}{" "}
                  Tiers and fees below are what your leader offers when you get there.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {detail.projects.map((project) => (
                    <article
                      key={`${project.title}-${project.tier}`}
                      className="rounded-3xl border border-line bg-white p-5"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-dark">
                        {project.tier}
                      </p>
                      <h4 className="mt-2 font-display text-base font-bold leading-snug text-navy">
                        {project.title}
                      </h4>
                      {project.fee && (
                        <p className="mt-2 text-sm font-semibold text-navy">
                          <LuTarget className="mr-1.5 inline size-4" aria-hidden="true" />
                          {project.fee}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      )}

      <section className="bg-white px-5 py-12 sm:px-6 md:py-16">
        <nav
          aria-label={"More skills"}
          className="mx-auto flex max-w-6xl items-stretch justify-between gap-3 border-t border-line pt-6"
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
      </section>

      <AppEnrollCta
        clubSlug={club}
        clubName={clubName}
        skillName={entry.name}
        body="This checklist is the exact list inside the app — same items, same wording, same sign-off."
      />
    </div>
  );
}

function RequirementItem({
  req,
  ink,
  order,
}: {
  req: SkillRequirement;
  ink: string;
  order: number;
}) {
  return (
    <li className="flex gap-3 text-left">
      <span
        className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold"
        style={{ background: `${ink}1a`, color: ink }}
      >
        {order}
      </span>
      <div className="min-w-0">
        <h4 className="text-sm font-semibold leading-relaxed text-navy md:text-base">
          {req.text}
        </h4>
        {req.criteria?.length ? (
          <ul
            className="mt-2 space-y-1.5 border-l pl-3.5"
            style={{ borderColor: `${ink}40` }}
          >
            {req.criteria.map((c) => (
              <li
                key={c}
                className="flex gap-2 text-sm leading-relaxed text-slate-gray"
              >
                <LuCircleCheck
                  className="mt-0.5 size-4 shrink-0"
                  style={{ color: ink }}
                />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}

function ChipCard({
  icon: Icon,
  eyebrow,
  chips,
  tone = "plain",
}: {
  icon: IconType;
  eyebrow: string;
  chips: string[];
  tone?: "plain" | "accent";
}) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-ink">
        <Icon className="size-4" aria-hidden="true" />
        {eyebrow}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li
            key={chip}
            className={
              tone === "accent"
                ? "rounded-full border border-cyan/25 bg-alice-blue px-3 py-1 text-xs font-semibold text-cyan-dark"
                : "rounded-full border border-line bg-alice-blue px-3 py-1 text-xs font-semibold text-navy"
            }
          >
            {chip}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SkillUnavailable({ clubSlug, skillId }: { clubSlug: string; skillId: string }) {
  return (
    <>
      <PageHero
        title={`${capitalize(clubSlug)} Skills`}
        mobileTitle="Skills"
        tagline="Every requirement, in plain words."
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
