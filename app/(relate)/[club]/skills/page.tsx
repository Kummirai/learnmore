import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  LuArrowRight,
  LuBadgeCheck,
  LuCircleCheck,
  LuSmartphone,
  LuTarget,
  LuUsers,
} from "react-icons/lu";

import PageHero from "@/components/PageHero";
import AppEnrollCta from "@/components/skills/AppEnrollCta";
import GrowSkillsSection from "@/components/skills/GrowSkillsSection";
import { getClub, getClubAccent } from "@/lib/clubs";
import { getSkills } from "@/lib/skills";
import { clipText, siteMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

type Params = { club: string };

/** Skills come from the API at request time. */
export const revalidate = 60;

/**
 * The web pages carry instructions only. Enrolment, requirement checklists,
 * evidence uploads and badge progress are the mobile app's job, so nothing here
 * reproduces them — the page explains a skill and hands the visitor to the app.
 */
const HOW_IT_WORKS = [
  {
    icon: LuTarget,
    title: "One real output per skill",
    body: "A skill is built around something you actually produce — a fund, a design portfolio, a working website — not hours of video.",
  },
  {
    icon: LuCircleCheck,
    title: "Levels you climb in order",
    body: "Every skill opens at your club's first level. Each level has a short list of things to prove, and the next level unlocks when they're signed off.",
  },
  {
    icon: LuBadgeCheck,
    title: "Evidence, then sign-off",
    body: "You capture the proof as you go — photos, links, amounts saved — and your leader reviews it. No self-declared ticks.",
  },
  {
    icon: LuSmartphone,
    title: "Worked in the app",
    body: "Enrolling, ticking requirements, uploading evidence and watching your progress is all done in the Relate app, online or offline.",
  },
  {
    icon: LuUsers,
    title: "Walked with a leader",
    body: "Your club leader sets the pace, checks your evidence and signs each requirement off at the weekly session.",
  },
];

function levelTint(color: string): string {
  return `linear-gradient(150deg, ${color}14 0%, #ffffff 72%)`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { club } = await params;
  const description = clipText(
    `What the ${capitalize(club)} skills framework covers, how each skill is worked and signed off, and how to start it in the Relate app.`,
  );
  return siteMetadata(
    {
      title: `${capitalize(club)} Skills`,
      description,
      openGraph: {
        type: "website",
        url: `${SITE_URL}/${club}/skills`,
        siteName: SITE_NAME,
        title: `${capitalize(club)} Skills`,
        description,
      },
    },
    `/${club}/skills`,
  );
}

function capitalize(str: string): string {
  return str
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/-./g, (m) => m[1].toUpperCase());
}

export default async function SkillsPage({ params }: { params: Promise<Params> }) {
  const { club } = await params;
  let catalog;
  try {
    catalog = await getSkills(club);
  } catch {
    return <SkillsUnavailable clubSlug={club} />;
  }

  let targetClub;
  try {
    targetClub = await getClub(club);
  } catch {
    return <SkillsUnavailable clubSlug={club} />;
  }
  if (!targetClub) return <SkillsUnavailable clubSlug={club} />;

  const clubName = targetClub.name;
  const clubVars = {
    "--club-accent": targetClub.color,
    "--club-accent-dark": targetClub.colorDark,
  } as CSSProperties;

  return (
    <div style={clubVars}>
      <PageHero
        style={clubVars}
        title={`${clubName} Skills`}
        mobileTitle="Skills"
        tagline="Skills explained here. Skills worked in the app."
        description={`Read what each ${clubName} skill builds and how it is signed off, then enrol and track your progress in the Relate app.`}
        watermark={String(catalog.count)}
        actions={
          <>
            <Link href="#how-it-works" className="btn-pill btn-light">
              How it works
            </Link>
            <Link href="#levels" className="btn-pill btn-outline-light">
              Browse the levels <LuArrowRight />
            </Link>
          </>
        }
        meta={[
          { label: "Skills", value: String(catalog.count) },
          { label: "Levels", value: String(catalog.levels.length) },
          { label: "Age group", value: targetClub.ageRange },
        ]}
        metaEnd={
          <Link
            href={`/${targetClub.slug}`}
            className={
              "inline-flex items-center gap-2 font-medium text-white hover:text-cyan-light transition-colors"
            }
          >
            <span className={"text-[11px] uppercase tracking-widest text-white/50"}>
              Back to
            </span>
            {clubName} ←
          </Link>
        }
      />

      <section
        id="how-it-works"
        className="reveal bg-stage px-5 py-16 sm:px-6 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
              The {clubName} method
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
              Nothing on this page is a to-do list.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
              These pages explain what each skill is for and what you&apos;ll be
              able to show at the end of it. The doing — enrolling, proving each
              requirement, uploading evidence and watching your progress —
              happens inside the Relate app with your leader.
            </p>
          </div>

          <div className="reveal reveal-stagger mt-14 grid gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {HOW_IT_WORKS.map(({ title, body, icon: Icon }) => (
              <article
                key={title}
                className="stagger-item border-t-2 border-cyan/60 pt-5"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-[linear-gradient(135deg,#13c5dd_0%,#0fa3c4_100%)] text-xl text-white shadow-[0_6px_16px_rgba(15,163,196,0.28)]">
                  <Icon />
                </span>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-navy">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-gray">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {club === "sprout-tweens" && (
        <section className="bg-stage px-5 pb-16 sm:px-6 md:pb-24">
          <div className="mx-auto max-w-6xl">
            <Link
              href={"/sprout-tweens/skills/sprout_03_programming/learn"}
              className={
                "group relative block overflow-hidden bg-deep-navy p-6 text-white md:p-8"
              }
            >
              <span
                aria-hidden={"true"}
                className={
                  "absolute -right-12 -top-12 size-44 rounded-full bg-teal/25 blur-3xl"
                }
              />
              <div className={"relative flex flex-wrap items-center gap-5"}>
                <div className={"min-w-0 flex-1"}>
                  <span
                    className={
                      "inline-block border border-teal/50 bg-teal/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-teal-glow"
                    }
                  >
                    Ages 9–12 · Instructor-approved
                  </span>
                  <h2 className={"mt-3 text-xl font-black md:text-2xl"}>
                    Programming Learning Portal
                  </h2>
                  <p className={"mt-1.5 max-w-2xl text-sm leading-relaxed text-white/75"}>
                    Your 4-year evolving profile website — follow curated free
                    resources, build each capstone, and get instructor sign-off.
                  </p>
                </div>
                <span
                  className={
                    "portal-btn portal-btn-primary !px-5 !py-3 shrink-0 group-hover:shadow-[0_0_18px_rgba(0,128,128,0.5)]"
                  }
                >
                  Open the portal →
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section id="levels" className="bg-white px-5 pt-16 pb-6 sm:px-6 md:pt-24 md:pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                {catalog.levels.length} levels · {catalog.count} skills
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                Pick a skill, read the instructions.
              </h2>
            </div>
            <p className="mx-auto max-w-md text-center text-sm leading-relaxed text-slate-gray md:mx-0 md:text-left md:text-base">
              Open any skill to see what it builds, how its levels work and what
              you&apos;ll hand your leader. Then enrol in the app.
            </p>
          </div>
        </div>
      </section>

      {catalog.levels.map((level, index) => {
        const levelSkills = catalog.skillsByLevel(level.id);
        if (levelSkills.length === 0) return null;
        const name = level.name?.trim() || `Level ${level.order}`;
        // "Level 1" twice in a row reads as a stutter.
        const numbered = new RegExp(`^level\\s*${level.order}$`, "i").test(name);
        return (
          <section
            key={level.id}
            className="px-5 py-12 sm:px-6 md:py-16"
            style={{ background: levelTint(level.color ?? targetClub.color) }}
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-7 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <span
                  className="font-display text-4xl font-black leading-none md:text-5xl"
                  style={{ color: level.colorDark, opacity: 0.22 }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  {!numbered && (
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: level.colorDark }}
                    >
                      Level {level.order}
                    </p>
                  )}
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-navy md:text-4xl">
                    {name}
                  </h3>
                  {level.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-gray md:text-base">
                      {level.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {levelSkills.map((skill) => (
                  <Link
                    key={skill.id}
                    href={`/${club}/skills/${skill.id}`}
                    className={
                      "group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_3px_rgba(11,25,44,0.05)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_rgba(11,25,44,0.12)]"
                    }
                  >
                    <span className={"relative block h-40 overflow-hidden"}>
                      <span
                        className={"absolute inset-0"}
                        style={{
                          background: `linear-gradient(135deg, ${level.colorDark ?? targetClub.colorDark} 0%, ${targetClub.color} 100%)`,
                        }}
                      />
                      {skill.image ? (
                        <Image
                          src={skill.image}
                          alt=""
                          fill
                          sizes={
                            "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          }
                          className={"relative object-cover"}
                        />
                      ) : (
                        <span
                          className={"relative flex h-full items-center justify-center"}
                        >
                          <span className={"text-4xl font-black text-white/25"}>
                            {skill.name[0]}
                          </span>
                        </span>
                      )}
                      {skill.type === "Compulsory" && (
                        <span
                          className={
                            "absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-navy"
                          }
                        >
                          Core skill
                        </span>
                      )}
                    </span>

                    <span className={"flex flex-1 flex-col p-5"}>
                      <span className="block font-display text-lg font-bold leading-snug text-navy group-hover:text-cyan-dark transition-colors">
                        {skill.name}
                      </span>
                      {skill.description && (
                        <span
                          className={
                            "mt-2 block text-sm leading-relaxed text-slate-gray line-clamp-3"
                          }
                        >
                          {skill.description}
                        </span>
                      )}
                      {skill.output && (
                        <span className="mt-4 block border-t border-line pt-3 text-sm leading-relaxed text-navy">
                          <span className="block text-[11px] font-bold uppercase tracking-widest text-gray-400">
                            You walk away with
                          </span>
                          <span className="mt-1 block line-clamp-2">{skill.output}</span>
                        </span>
                      )}
                      <span
                        className="mt-4 flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all"
                        style={{ color: level.colorDark ?? targetClub.colorDark }}
                      >
                        Read the instructions
                        <LuArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <AppEnrollCta clubSlug={targetClub.slug} clubName={clubName} />

      <section className="bg-stage px-5 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <GrowSkillsSection />
        </div>
      </section>
    </div>
  );
}

async function SkillsUnavailable({ clubSlug }: { clubSlug: string }) {
  const accent = await getClubAccent(clubSlug);
  const clubVars = {
    "--club-accent": accent.color,
    "--club-accent-dark": accent.colorDark,
  } as CSSProperties;

  return (
    <div style={clubVars}>
      <PageHero
        style={clubVars}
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
            We couldn&apos;t load the skills framework.
          </p>
          <p className={"text-sm text-red-600 mb-5"}>
            The skill list is unavailable right now — please try again in a moment.
          </p>
          <a
            href={`/${clubSlug}/skills`}
            className={
              "text-sm font-semibold text-red-700 underline underline-offset-4"
            }
          >
            Try again
          </a>
        </div>
      </section>
    </div>
  );
}
