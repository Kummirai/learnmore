import type { IconType } from "react-icons";
import {
  LuArrowUpRight,
  LuCode,
  LuCpu,
  LuGraduationCap,
  LuLibrary,
  LuTerminal,
  LuVideo,
  LuGlobe,
} from "react-icons/lu";

type Brand = {
  name: string;
  tagline: string;
  body: string;
  href: string;
  icon: IconType;
  accent: string;
  /** Where Relate points learners at them. */
  usedFor: string;
};

/**
 * The institutions Relate recommends after (and alongside) the club curriculum.
 * The four platforms mirror the app's skill-resources list; the rest come from
 * the `learningProvider` fields on the skills catalogue.
 */
const BRANDS: Brand[] = [
  {
    name: "Saylor University",
    tagline: "Free university-level courses",
    body: "Formerly Saylor Academy, this nonprofit has offered tuition-free, self-paced courses since 2008. 160+ courses, free completion certificates, and ACE-recommended college credit through $5 proctored exams.",
    href: "https://www.saylor.org",
    icon: LuLibrary,
    accent: "#244A7A",
    usedFor: "Any club member ready for university-level study",
  },
  {
    name: "ALX Africa",
    tagline: "Affordable tech training for Africa",
    body: "Intensive programmes in software engineering, data science, AI and cloud — funded by the Mastercard Foundation.",
    href: "https://www.alxafrica.com",
    icon: LuGlobe,
    accent: "#020D43",
    usedFor: "Serious tech careers after Surge",
  },
  {
    name: "BYU-Pathway Worldwide",
    tagline: "Online certificates and degrees",
    body: "Affordable, faith-based higher education — certificates and degrees in business, technology, communication and health, available in 180+ countries.",
    href: "https://www.byupathway.edu",
    icon: LuGraduationCap,
    accent: "#B8860B",
    usedFor: "Accredited qualifications while you work",
  },
  {
    name: "freeCodeCamp",
    tagline: "1,000+ free coding certifications",
    body: "An entirely free, self-paced curriculum — web development, Python, data science and more — with verified certificates.",
    href: "https://www.freecodecamp.org",
    icon: LuCode,
    accent: "#1b1b32",
    usedFor: "Programming, from the Sprout portal upwards",
  },
  {
    name: "Cisco Networking Academy",
    tagline: "Introduction to Data Science, free",
    body: "Cisco's free data-science course is the curriculum behind the club's Data Science skills, taught by volunteer mentors.",
    href: "https://www.netacad.com/courses/introduction-data-science?courseLang=en-US",
    icon: LuCpu,
    accent: "#0a7e99",
    usedFor: "Sprout and Surge Data Science",
  },
  {
    name: "The Odin Project",
    tagline: "Full Stack JavaScript curriculum",
    body: "An open, project-based path from HTML to deployed applications — the learning source for the club's software track.",
    href: "https://www.theodinproject.com",
    icon: LuTerminal,
    accent: "#0a7e99",
    usedFor: "Surge: Software & Web Development",
  },
  {
    name: "YouTube Creator Academy",
    tagline: "Official creator guidance",
    body: "YouTube's own lessons on filming, publishing, analytics and growing a channel responsibly.",
    href: "https://creatoracademy.youtube.com/",
    icon: LuVideo,
    accent: "#0a7e99",
    usedFor: "Surge: Video Editing & Channel Production",
  },
];

/**
 * Curated next-step learning — the institutions Relate points ambitious
 * members towards once the club curriculum is not enough.
 */
export default function GrowSkillsSection() {
  return (
    <div aria-labelledby="grow-skills">
      <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
          Grow your skills
        </p>
        <h2
          id="grow-skills"
          className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl"
        >
          The clubs are not the ceiling.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
          Free and affordable institutions our members work through after — or
          alongside — the club curriculum. Most are self-paced, and several
          carry certificates you can put on a CV.
        </p>
      </div>

      <div className="reveal reveal-stagger mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BRANDS.map(({ name, tagline, body, href, icon: Icon, accent, usedFor }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="stagger-item group flex flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(11,25,44,0.05)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_rgba(11,25,44,0.12)]"
          >
            <span
              className="grid size-11 place-items-center rounded-2xl text-xl"
              style={{ background: `${accent}1a`, color: accent }}
            >
              <Icon />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy">
              {name}
            </h3>
            <p className="mt-1 text-sm font-semibold" style={{ color: accent }}>
              {tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-gray">{body}</p>
            <p className="mt-auto pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">
              {usedFor}
            </p>
            <span className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-navy">
              Visit site
              <LuArrowUpRight
                className="size-4 text-gray-400 transition-colors group-hover:text-cyan-dark"
                aria-hidden="true"
              />
            </span>
          </a>
        ))}
      </div>

      <p className="mt-8 text-xs leading-relaxed text-slate-gray">
        Relate is not affiliated with, endorsed by, or sponsored by these
        organisations — they are listed as learning opportunities. Costs,
        availability and credit transfer change, so confirm the details on their
        own sites.
      </p>
    </div>
  );
}
