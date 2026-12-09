import { FaAndroid } from "react-icons/fa";
import { LuArrowDownToLine } from "react-icons/lu";

import IosPwaInstallCta from "@/components/IosPwaInstallCta";
import JoinCta from "@/components/join/JoinCta";
import { APP_VERSION, LATEST_APK_URL } from "@/lib/app-version";

const ACCENT = "var(--club-accent,#13c5dd)";
const ACCENT_DARK = "var(--club-accent-dark,#0a7e99)";

/** The whole point of the page: the reading is here, the doing is in the app. */
const STEPS = [
  "Sign in with the club invite your leader sent you.",
  "Open Skills, pick this one and enrol in your level.",
  "Tick requirements off as you go, with photos or links.",
  "Your leader reviews the evidence and signs it off.",
];

/**
 * Closing band on the public skills pages. Enrolment, requirement checklists,
 * evidence and badges all live in the Relate app, so the web page's last job is
 * to hand the visitor over to it.
 */
export default function AppEnrollCta({
  clubSlug,
  clubName,
  skillName,
  eyebrow = "In the Relate app",
  title,
  body,
}: {
  clubSlug: string;
  clubName: string;
  /** Names the skill when the band sits on a skill page. */
  skillName?: string;
  eyebrow?: string;
  title?: string;
  body?: string;
}) {
  const heading =
    title ??
    (skillName
      ? `Take ${skillName} into the app.`
      : `Everything above happens in the app.`);
  const copy =
    body ??
    `Enrolling, ticking off requirements, uploading evidence and tracking your badge all happen in the Relate app — the same app your ${clubName} leader uses to sign your work off.`;

  return (
    <section
      id="get-the-app"
      className="relative scroll-mt-6 overflow-hidden bg-stage px-5 py-16 text-navy sm:px-6 md:py-24"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full opacity-[0.16] blur-3xl"
        style={{ background: `radial-gradient(circle, ${ACCENT} 0%, transparent 65%)` }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)` }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight md:text-5xl">
            {heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
            {copy}
          </p>

          <ol className="reveal reveal-stagger mt-9 grid gap-4 sm:grid-cols-2">
            {STEPS.map((line, i) => (
              <li key={line} className="stagger-item flex gap-3 text-left">
                <span
                  className="grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold"
                  style={{
                    background: `color-mix(in srgb, ${ACCENT_DARK} 12%, transparent)`,
                    color: ACCENT_DARK,
                  }}
                >
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-slate-gray">
                  {line}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href={LATEST_APK_URL} download className="btn-pill btn-signin w-full">
              <FaAndroid className="text-lg" />
              Download for Android
            </a>
            <JoinCta
              href={`/join?club=${clubSlug}`}
              className="btn-pill w-full border border-line bg-white text-navy hover:border-cyan-ink"
            >
              Join {clubName}
            </JoinCta>
          </div>

          <div className="mt-7 border-t border-line pt-6">
            <IosPwaInstallCta align="left" />
            <p className="mt-4 flex flex-wrap items-center gap-2 text-xs leading-relaxed text-slate-gray">
              <LuArrowDownToLine className="size-4 shrink-0" />
              Free · Android 8.0+ · v{APP_VERSION.latestVersion} ·
              iPhone installs from Safari
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
