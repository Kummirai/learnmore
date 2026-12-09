import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  LuArrowRight,
  LuBookOpen,
  LuCircleCheck,
  LuListChecks,
  LuLock,
  LuSmartphone,
  LuUsers,
} from "react-icons/lu";

import PageHero from "@/components/PageHero";
import AppEnrollCta from "@/components/skills/AppEnrollCta";
import GrowSkillsSection from "@/components/skills/GrowSkillsSection";
import SkillPhoto from "@/components/skills/SkillPhoto";
import { getClub, getClubAccent } from "@/lib/clubs";
import { getSkills, type Skill } from "@/lib/skills";
import { clipText, siteMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHITE_TAGLINE_SLUGS } from "@/constants/relate";
import {
  capitalize,
  levelTint,
  shortTitle,
  skillIcon,
} from "@/components/skills/skillCopy";

type Params = { club: string };

/** Skills come from the API at request time. */
export const revalidate = 60;

/**
 * The web pages explain a skill — what it is for and what it asks of you — but
 * nothing here is interactive. Enrolment, answers, evidence and badges belong
 * to the mobile app.
 */
const HOW_IT_WORKS = [
  {
    icon: LuBookOpen,
    title: "The teaching comes first",
    body: "Every skill opens with something to read before anything you fill in.",
  },
  {
    icon: LuLock,
    title: "You answer for yourself",
    body: "Your own answers stay yours until both sides have submitted them.",
  },
  {
    icon: LuListChecks,
    title: "A task you actually do",
    body: "Each step ends with something small you do in real life, then a check-in so you know it happened.",
  },
  {
    icon: LuUsers,
    title: "Someone is watching",
    body: "A spouse, an accountability partner or your club leader sees the work and asks about it.",
  },
  {
    icon: LuSmartphone,
    title: "All of it in the app",
    body: "Enrolling, answering, ticking and your badge happen in the Relate app. This page explains the skill.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { club } = await params;
  const description = clipText(
    `Every ${capitalize(club)} skill in one place: what it is for, what it asks of you and how it is signed off — then enrol in the Relate app.`,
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
  const numericAge = targetClub.ageRange.match(/^[\d–+ ]+/) ? targetClub.ageRange : null;

  return (
    <div style={clubVars}>
      <PageHero
        bgImage={targetClub.heroImage}
        style={clubVars}
        title={`${clubName} Skills`}
        mobileTitle="Skills"
        tagline="Learn it here. Lead it in the app."
        taglineWhite={WHITE_TAGLINE_SLUGS.has(club)}
        description={targetClub.description}
        watermark={numericAge ? numericAge.replace(" yrs", "").trim() : undefined}
        actions={
          <>
            <Link href="#skills" className="btn-pill btn-light">
              See the skills
            </Link>
            <Link href="#get-the-app" className="btn-pill btn-outline-light">
              Get the app <LuArrowRight />
            </Link>
          </>
        }
      />

      <section
        id="method"
        className="reveal bg-stage px-5 py-16 sm:px-6 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                The {clubName} method
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                A skill is something you do, not something you read.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
                Every {clubName} skill runs the same way: something to read, your
                own answers, one small task you actually do, and someone who asks
                about it. You read it here; you do it in the Relate app.
              </p>
            </div>

            <SkillPhoto skill={catalog.skills.find((s) => s.image)} fallback={clubName} />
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

      <section id="skills" className="bg-white px-5 pt-16 pb-6 sm:px-6 md:pt-24 md:pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                {catalog.count} skills
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                Pick the one you want first.
              </h2>
            </div>
            <p className="mx-auto max-w-md text-center text-sm leading-relaxed text-slate-gray md:mx-0 md:text-left md:text-base">
              Open a skill to read what it is for, what it asks of you and how
              it is signed off.
            </p>
          </div>
        </div>
      </section>

      {catalog.skills.map((skill, index) => {
        const level = catalog.getLevel(skill.levelId);
        const color = level?.color ?? targetClub.color;
        const ink = level?.colorDark ?? targetClub.colorDark;
        return (
          <SkillSection
            key={skill.id}
            club={club}
            skill={skill}
            index={index}
            color={color}
            ink={ink}
          />
        );
      })}

      <section className="bg-stage px-5 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <GrowSkillsSection />
        </div>
      </section>

      <AppEnrollCta clubSlug={targetClub.slug} clubName={clubName} />
    </div>
  );
}

function SkillSection({
  club,
  skill,
  index,
  color,
  ink,
}: {
  club: string;
  skill: Skill;
  index: number;
  color: string;
  ink: string;
}) {
  const Icon = skillIcon(skill.icon);
  const imageRight = index % 2 === 1;
  const points = (
    (skill.levels?.length
      ? skill.levels.flatMap((level) => level.requirements ?? [])
      : skill.requirements) ?? []
  )
    .filter((r) => r.text)
    .slice(0, 3);

  return (
    <section
      className="px-5 py-12 sm:px-6 md:py-16"
      style={{ background: levelTint(color) }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-14">
        <div
          className={`reveal relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_18px_42px_rgba(11,25,44,0.14)] ${
            imageRight ? "md:order-2" : ""
          }`}
        >
          <SkillPhoto skill={skill} fallback={shortTitle(skill.name)} />
          <span
            className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-2xl text-xl shadow-sm"
            style={{
              background: `linear-gradient(135deg, ${color} 0%, ${ink} 100%)`,
              color: "#ffffff",
            }}
          >
            <Icon />
          </span>
        </div>

        <div className="reveal text-center md:text-left">
          <div className="flex items-baseline justify-center gap-4 md:justify-start">
            <span
              className="font-display text-4xl font-black leading-none md:text-5xl"
              style={{ color: ink, opacity: 0.22 }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: ink }}
            >
              {skill.type === "Compulsory" ? "Core skill" : "Elective"}
            </p>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy md:text-4xl">
            {skill.name}
          </h3>
          {skill.description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-gray md:text-base">
              {skill.description}
            </p>
          )}
          {points.length > 0 && (
            <ul className="mt-5 space-y-3 text-left">
              {points.map((point) => (
                <li
                  key={point.text}
                  className="flex gap-3 text-sm leading-relaxed text-navy"
                >
                  <LuCircleCheck
                    className="mt-0.5 shrink-0"
                    style={{ color: ink }}
                  />
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
          )}
          <Link
            href={`/${club}/skills/${skill.id}`}
            className="link-chevron mt-6 text-sm font-semibold"
            style={{ color: ink }}
          >
            Every requirement and criteria
            <span className="sr-only"> for {skill.name}</span>
          </Link>
        </div>
      </div>
    </section>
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
        tagline="Learn it here. Lead it in the app."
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
