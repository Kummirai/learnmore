/**
 * The ultimate objective of each skill — what the person ends up with in their
 * own life, not the artefacts the programme produces along the way.
 *
 * The catalogue carries mechanics (lessons, cards, requirements); this is the
 * outcome those mechanics are for. Ids match the public skills catalogue.
 */

export type SkillObjective = {
  headline: string;
  body: string;
};

const OBJECTIVES: Record<string, SkillObjective> = {
  // ── Pulse / Prime ────────────────────────────────────────────────────────
  pulse_networking: {
    headline: "A network that works for you.",
    body: "The people you already know become real relationships you can call on — and asking for help stops feeling like asking for a favour.",
  },
  prime_networking: {
    headline: "A network that works for you.",
    body: "The people you already know become real relationships you can call on — and asking for help stops feeling like asking for a favour.",
  },
  pulse_smart_saver: {
    headline: "Money you are in charge of.",
    body: "You know what comes in, what goes out and what is being saved, and one bad month no longer becomes debt.",
  },
  prime_smart_saver: {
    headline: "Money you are in charge of.",
    body: "You know what comes in, what goes out and what is being saved, and one bad month no longer becomes debt.",
  },
  pulse_stress_wellbeing: {
    headline: "Less stress. Steadier days.",
    body: "You catch stress early, you know what actually calms you, and there is someone who notices when you are not coping.",
  },
  prime_stress_wellbeing: {
    headline: "Less stress. Steadier days.",
    body: "You catch stress early, you know what actually calms you, and there is someone who notices when you are not coping.",
  },
  pulse_three_year_vision: {
    headline: "A life you are building on purpose.",
    body: "You can say where you want to be in three years, what it costs, and what you are doing about it this month.",
  },
  prime_three_year_vision: {
    headline: "A life you are building on purpose.",
    body: "You can say where you want to be in three years, what it costs, and what you are doing about it this month.",
  },

  // ── Spark ────────────────────────────────────────────────────────────────
  "intimacy-connection": {
    headline: "Closer, at your own pace.",
    body: "You stay close to your spouse when life gets busy, because the habit holding you together is small enough to keep.",
  },
  "stress-wellbeing": {
    headline: "Steadier together.",
    body: "Stress stops being a surprise: you know your own signs, what calms you, and who to turn to when it is more than stress.",
  },

  // ── Anchor ───────────────────────────────────────────────────────────────
  parenting: {
    headline: "A calmer home.",
    body: "You end up steadier as a parent — clearer boundaries, less shouting, and children who know where they stand.",
  },
  "budgeting-anchor": {
    headline: "Money you can account for.",
    body: "Every rand has a job before the month starts, so a tight month stops being an emergency.",
  },
  "financial-planning-anchor": {
    headline: "A future that is planned for.",
    body: "Your family's money is protected and working toward something, instead of reacting to whatever arrives.",
  },
  "cv-job-search": {
    headline: "Work you can get.",
    body: "You walk into an interview knowing what you offer, with a CV that opens the door.",
  },
  "time-management": {
    headline: "A week you actually control.",
    body: "Work, children and your own time each get their place, and you stop living in reaction.",
  },
  "cooking-on-a-budget": {
    headline: "Good food on what you have.",
    body: "Your family eats well on the money you have, without the end-of-month scramble.",
  },
  "first-aid-anchor": {
    headline: "Calm when it matters.",
    body: "When something goes wrong you know what to do in the first minutes instead of freezing.",
  },
  "counselling-basics": {
    headline: "People feel heard by you.",
    body: "You can sit with someone in pain and help them take the next step, without trying to fix everything.",
  },
  "digital-skills-anchor": {
    headline: "Tools that work for you.",
    body: "Your files, projects and routine run on systems you set up, not on memory and luck.",
  },
  "faith-resilience": {
    headline: "Strength that holds.",
    body: "Your faith becomes something you practise in hard weeks, not only in good ones.",
  },

  // ── Synergy ──────────────────────────────────────────────────────────────
  "advanced-communication": {
    headline: "Hard conversations that end well.",
    body: "You can raise the thing you have been avoiding and still keep the relationship.",
  },
  "conflict-resolution-synergy": {
    headline: "Conflict that grows you.",
    body: "Disagreement stops being damage and becomes something you and the other person come through.",
  },
  "financial-legacy": {
    headline: "Wealth that outlasts you.",
    body: "What you build is protected and passed on deliberately, not left to chance.",
  },
  "investing-synergy": {
    headline: "Investments you can defend.",
    body: "You know what you own, why you own it, and what it costs you to hold.",
  },
  "parenting-teens": {
    headline: "A teenager you still talk to.",
    body: "You keep the relationship while holding the line, and launch them without losing them.",
  },
  "marriage-enrichment": {
    headline: "A marriage with room to grow.",
    body: "Closeness, honesty and shared meaning stop depending on having a good week.",
  },
  "leadership-synergy": {
    headline: "People follow you for a reason.",
    body: "You lead yourself first, and others trust your direction because it is steady.",
  },
  "mentoring-couples": {
    headline: "Couples you strengthen.",
    body: "You become the person another couple calls before things fall apart.",
  },
  "health-wellness-synergy": {
    headline: "Habits your body keeps.",
    body: "How you sleep, move and eat holds through busy seasons, not just through January.",
  },
  "faith-legacy": {
    headline: "Faith your family inherits.",
    body: "What you believe is visible in your home, and passed on on purpose.",
  },

  // ── Surge ────────────────────────────────────────────────────────────────
  surge_01_money_mastery: {
    headline: "Money that funds your future.",
    body: "What you earn stops disappearing — it builds the fund that pays for your studies.",
  },
  surge_02_freelance_design: {
    headline: "Design you get paid for.",
    body: "You leave with work clients have actually bought, and the confidence to charge for it.",
  },
  surge_03_build_and_ship: {
    headline: "Software that runs in the real world.",
    body: "You ship something people can open and use, instead of tutorials you never finished.",
  },
  surge_04_data_for_decisions: {
    headline: "Answers from real data.",
    body: "You can take a messy problem, measure it, and show other people what it means.",
  },
  surge_05_video_editing: {
    headline: "A channel that keeps publishing.",
    body: "Your team turns ideas into episodes on a rhythm you can actually keep.",
  },

  // ── Sprout Tweens ────────────────────────────────────────────────────────
  sprout_01_smart_saver: {
    headline: "Saving that becomes a habit.",
    body: "You understand what money is for, and you can show that you saved for something you wanted.",
  },
  sprout_02_graphic_design: {
    headline: "Designs people notice.",
    body: "You can take an idea and make it look like it matters.",
  },
  sprout_03_programming: {
    headline: "You can build things.",
    body: "A game or a page that works because you wrote it, not because you followed steps.",
  },
  sprout_04_data_science: {
    headline: "You can read the numbers.",
    body: "You collect real data and turn it into a picture that explains something.",
  },
};

export function getSkillObjective(skillId: string): SkillObjective | undefined {
  return OBJECTIVES[skillId];
}
