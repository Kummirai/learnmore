import Image from "next/image";

import type { Skill } from "@/lib/skills";

/** Skill photo when the catalogue has one, club gradient + initial when it doesn't. */
export default function SkillPhoto({
  skill,
  fallback,
}: {
  skill?: Skill;
  fallback: string;
}) {
  return (
    <div className="relative h-full w-full bg-[linear-gradient(135deg,var(--club-accent)_0%,var(--club-accent-dark)_100%)]">
      {skill?.image ? (
        <Image
          src={skill.image}
          alt={skill.name}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover"
        />
      ) : (
        <span className="grid h-full place-items-center font-display text-4xl font-black text-white/35">
          {fallback.charAt(0)}
        </span>
      )}
    </div>
  );
}
