import Image from "next/image";

import type { Skill } from "@/lib/skills";

/** Skill photo when the catalogue has one, club gradient + initial when it doesn't. */
export default function SkillPhoto({
  skill,
  fallback,
  image,
  alt,
}: {
  skill?: Skill;
  fallback: string;
  /** Overrides the skill photo — used for per-level artwork. */
  image?: string;
  alt?: string;
}) {
  const src = image ?? skill?.image;

  return (
    <div className="relative h-full w-full bg-[linear-gradient(135deg,var(--club-accent)_0%,var(--club-accent-dark)_100%)]">
      {src ? (
        <Image
          src={src}
          alt={alt ?? skill?.name ?? fallback}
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
