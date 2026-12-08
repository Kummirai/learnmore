import { FaAndroid } from "react-icons/fa";
import { LuArrowDownToLine } from "react-icons/lu";

import IosPwaInstallCta from "@/components/IosPwaInstallCta";
import JoinCta from "@/components/join/JoinCta";
import { APP_VERSION, LATEST_APK_URL } from "@/lib/app-version";

/**
 * Closing band on the public skills pages. Enrolment, requirement checklists,
 * evidence and badges all live in the Relate app, so the web page's last job is
 * to hand the visitor over to it.
 */
export default function AppEnrollCta({
  clubSlug,
  clubName,
  skillName,
  eyebrow = "Take it further",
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
  const heading = title ?? (skillName ? `Ready to start ${skillName}?` : `Ready to start your skills?`);
  const copy =
    body ??
    `Enrolling, ticking off requirements, uploading evidence and tracking your badge all happen in the Relate app — the same app your ${clubName} leader uses to sign your work off.`;

  return (
    <section
      id="get-the-app"
      className="scroll-mt-6 bg-navy px-5 py-16 text-white sm:px-6 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-light">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
            {heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg">
            {copy}
          </p>
          <ul className="mt-6 space-y-2.5 text-left">
            {[
              "Sign in with the club invite your leader sent you.",
              "Open Skills, pick this one and enrol in your level.",
              "Tick requirements off as you go and attach photos or links.",
              "Your leader reviews the evidence and signs it off.",
            ].map((line) => (
              <li
                key={line}
                className="flex gap-2.5 text-sm leading-relaxed text-white/75"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan"
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-col items-center gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="flex w-full flex-col items-stretch gap-3">
            <a
              href={LATEST_APK_URL}
              download
              className="btn-pill btn-light w-full"
            >
              <FaAndroid className="text-lg" />
              Download for Android
            </a>
            <JoinCta
              href={`/join?club=${clubSlug}`}
              className="btn-pill btn-outline-light w-full"
            >
              Join {clubName}
            </JoinCta>
          </div>
          <IosPwaInstallCta tone="dark" align="center" />
          <p className="flex flex-wrap items-center justify-center gap-2 text-center text-xs leading-relaxed text-white/55">
            <LuArrowDownToLine className="size-4 shrink-0" />
            Free · Android 8.0+ · v{APP_VERSION.latestVersion} ·
            iPhone installs from Safari
          </p>
        </div>
      </div>
    </section>
  );
}
