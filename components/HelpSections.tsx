import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuCircleCheck,
  LuHandHeart,
  LuHeart,
  LuLeaf,
  LuUsers,
} from "react-icons/lu";

type Pillar = {
  letter: string;
  word: string;
  title: string;
  body: string;
  points: string[];
  icon: IconType;
  image: string;
  imageAlt: string;
  tint: string;
  ink: string;
  chip: string;
  chipInk: string;
};

const pillars: Pillar[] = [
  {
    letter: "H",
    word: "Helping",
    title: "We step in where it hurts",
    body: "When people are struggling, we show up with practical care — a meal, a tuition fee, or words of comfort — meeting the need in front of us.",
    points: [
      "Immediate, practical support where people are struggling.",
      "Food, school fees, essentials and a listening ear when it matters most.",
      "Help offered with dignity, never as distant charity.",
    ],
    icon: LuHandHeart,
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200&q=80",
    imageAlt: "Volunteers packing food boxes for community support",
    tint: "linear-gradient(150deg, #e7fbff 0%, #ffffff 70%)",
    ink: "#0a7e99",
    chip: "linear-gradient(135deg, #13c5dd 0%, #0fa3c4 100%)",
    chipInk: "#ffffff",
  },
  {
    letter: "E",
    word: "Every",
    title: "Everyone matters",
    body: "No one is too small or too far away to be heard. Every person carries value, and every story deserves attention.",
    points: [
      "Every person matters, regardless of age, background or circumstance.",
      "No one is too small, too far away, or too overlooked to be heard.",
      "We listen first, so support fits real people and real lives.",
    ],
    icon: LuUsers,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80",
    imageAlt: "Diverse group of people smiling together outdoors",
    tint: "linear-gradient(150deg, #eaf4ff 0%, #ffffff 70%)",
    ink: "#0369a1",
    chip: "linear-gradient(135deg, #38bdf8 0%, #0369a1 100%)",
    chipInk: "#ffffff",
  },
  {
    letter: "L",
    word: "Life",
    title: "We serve the whole person",
    body: "Behind every need is a life with dreams. We look beyond the immediate problem and care for the whole person — emotionally, practically and spiritually.",
    points: [
      "Behind every need is a life with dreams, hopes and potential.",
      "We serve the whole person, not just the problem they present.",
      "Care includes comfort, encouragement and practical next steps.",
    ],
    icon: LuHeart,
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&q=80",
    imageAlt: "People sitting together in supportive conversation",
    tint: "linear-gradient(150deg, #fff8e3 0%, #ffffff 70%)",
    ink: "#8a680d",
    chip: "linear-gradient(135deg, #f4dfa0 0%, #f0b429 100%)",
    chipInk: "#0b192c",
  },
  {
    letter: "P",
    word: "Prosper",
    title: "Grow beyond today",
    body: "We want people to grow and reach their goals, not just get through today. Help should open a path to independence, confidence and lasting change.",
    points: [
      "We help people grow and reach their goals, not just get through today.",
      "Support is aimed at independence, confidence and lasting change.",
      "Prosperity means people can stand strong and thrive in every area of life.",
    ],
    icon: LuLeaf,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
    imageAlt: "People learning and working together toward a goal",
    tint: "linear-gradient(150deg, #e6f9f5 0%, #ffffff 70%)",
    ink: "#006666",
    chip: "linear-gradient(135deg, #14b8a6 0%, #008080 100%)",
    chipInk: "#ffffff",
  },
];

export default function HelpSections() {
  return (
    <>
      <section id="mission" className="reveal bg-stage px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
                H.E.L.P
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
                Helping Every Life Prosper.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-gray md:text-lg">
                H.E.L.P is how we respond to need — with compassion, dignity and
                a commitment to lasting change. We don&apos;t just meet a moment;
                we walk with people toward a better tomorrow.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_18px_42px_rgba(11,25,44,0.14)]">
              <Image
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&q=80"
                alt="Volunteer supporting a child in a community setting"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="reveal reveal-stagger mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ letter, word, body, icon: Icon, ink }) => (
              <article key={letter} className="stagger-item border-t-2 border-cyan/60 pt-5">
                <span
                  className="grid size-11 place-items-center rounded-2xl text-xl text-white shadow-[0_6px_16px_rgba(15,163,196,0.28)]"
                  style={{ background: "linear-gradient(135deg, #13c5dd 0%, #0fa3c4 100%)" }}
                >
                  <Icon />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: ink }}>
                  {letter} — {word}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-gray">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pillars" className="bg-white px-5 pt-16 pb-6 sm:px-6 md:pt-24 md:pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-ink">
              The H.E.L.P acronym
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-5xl">
              Four commitments, one purpose.
            </h2>
          </div>
        </div>
      </section>

      {pillars.map((pillar, index) => {
        const Icon = pillar.icon;
        const imageRight = index % 2 === 1;
        return (
          <section key={pillar.letter} className="px-5 py-12 sm:px-6 md:py-16" style={{ background: pillar.tint }}>
            <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={`reveal relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_18px_42px_rgba(11,25,44,0.14)] ${imageRight ? "md:order-2" : ""}`}>
                <Image
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
                <span
                  className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-2xl text-xl shadow-sm"
                  style={{ background: pillar.chip, color: pillar.chipInk }}
                >
                  <Icon />
                </span>
              </div>
              <div className="reveal text-center md:text-left">
                <div className="flex items-baseline justify-center gap-4 md:justify-start">
                  <span className="font-display text-5xl font-black leading-none md:text-6xl" style={{ color: pillar.ink, opacity: 0.25 }}>
                    {pillar.letter}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: pillar.ink }}>
                    {pillar.word}
                  </p>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy md:text-4xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-gray md:text-base">{pillar.body}</p>
                <ul className="mt-5 space-y-3 text-left">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-navy">
                      <LuCircleCheck className="mt-0.5 shrink-0" style={{ color: pillar.ink }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-navy px-5 py-16 text-white sm:px-6 md:py-24">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-light">
              Be part of H.E.L.P
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              A small step in can change a whole life.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 md:text-base">
              Whether you need support or want to give it, there is a place for you.
              Join a club, make a request, or reach out to serve.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Link href="/requests" className="btn-pill btn-light">
              Give or get help <LuArrowRight />
            </Link>
            <Link href="/join" className="btn-pill btn-outline-light">
              Join a club
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
