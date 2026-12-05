"use client";

import { useEffect, useState } from "react";
import { AdminHeader, Badge, Button, Card, Field, Input, Select, TextArea } from "@/components/admin/ui";

type LessonPrompt = { id: string; text: string };

type Lesson = {
    id: string;
    title: string;
    text: string;
    sources: unknown;
    scripture: unknown;
    prompts: LessonPrompt[];
    month?: number;
    planYear?: number;
};

type GoalItem = { id: string; title: string; description: string };
type Milestone = { phase: number; name: string; endsYear: number; share: number };
type SeasonEntry = { month: number; activity: string };

type Config = {
    lessons: Lesson[];
    guidingWords: string[];
    goalMenu: GoalItem[];
    milestones: Milestone[];
    season: SeasonEntry[];
};

type Stats = {
    season: string;
    linkedCouples: number;
    lesson1Completed: number;
    lesson2Completed: number;
    visionAgreed: number;
    goalAgreed: number;
};

const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

function emptyConfig(): Config {
    return { lessons: [], guidingWords: [], goalMenu: [], milestones: [], season: [] };
}

export default function AdminSparkPage() {
    return (
        <section
            className="flex-1 px-4 py-10 md:py-14"
            style={{ background: "linear-gradient(115deg, #f5f8fb 0%, #eff5f9 60%, #f5f8fb 100%)" }}
        >
            <div className="max-w-6xl mx-auto">
                <SparkBody />
            </div>
        </section>
    );
}

function SparkBody() {
    const [config, setConfig] = useState<Config | null>(null);
    const [stats, setStats] = useState<Stats | null>(null);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [saving, setSaving] = useState("");
    const [lessonIndex, setLessonIndex] = useState(0);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const [configRes, statsRes] = await Promise.all([
                    fetch("/api/admin/spark-config", { cache: "no-store" }),
                    fetch("/api/admin/spark-progress", { cache: "no-store" }),
                ]);
                const configJson = await configRes.json().catch(() => null);
                const statsJson = await statsRes.json().catch(() => null);
                if (cancelled) return;
                if (!configRes.ok) {
                    setError(typeof configJson?.error === "string" ? configJson.error : "Couldn't load Spark config.");
                    setConfig(emptyConfig());
                    return;
                }
                setConfig({
                    lessons: Array.isArray(configJson?.data?.lessons) ? configJson.data.lessons : [],
                    guidingWords: Array.isArray(configJson?.data?.guidingWords) ? configJson.data.guidingWords : [],
                    goalMenu: Array.isArray(configJson?.data?.goalMenu) ? configJson.data.goalMenu : [],
                    milestones: Array.isArray(configJson?.data?.milestones) ? configJson.data.milestones : [],
                    season: Array.isArray(configJson?.data?.season) ? configJson.data.season : [],
                });
                setStats(statsJson?.data ?? null);
                setError("");
            } catch {
                if (cancelled) return;
                setError("Couldn't reach the API. Is the backend up?");
                setConfig(emptyConfig());
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    const save = async (kind: string, body: Record<string, unknown>) => {
        setSaving(kind);
        setNotice("");
        setError("");
        try {
            const res = await fetch("/api/admin/spark-config", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ kind, ...body }),
            });
            const json = await res.json().catch(() => null);
            if (!res.ok) {
                setError(typeof json?.error === "string" ? json.error : "Couldn't save changes.");
                return;
            }
            setNotice("Saved.");
        } catch {
            setError("Couldn't reach the API. Is the backend up?");
        } finally {
            setSaving("");
        }
    };

    const patch = (updater: (draft: Config) => Config) => {
        setConfig((current) => (current ? updater({ ...current }) : current));
    };

    if (!config) {
        return (
            <>
                <AdminHeader eyebrow="Spark Club" title="Spark Club content" sub="Lessons, guiding words, goals and season calendar." />
                <Card>
                    <p className="text-sm text-slate-gray">{error || "Loading…"}</p>
                </Card>
            </>
        );
    }

    const lesson = config.lessons[lessonIndex] ?? null;

    const updateLesson = (changes: Partial<Lesson>) => {
        if (!lesson) return;
        patch((draft) => {
            draft.lessons[lessonIndex] = { ...lesson, ...changes };
            return draft;
        });
    };

    return (
        <>
            <AdminHeader
                eyebrow="Spark Club"
                title="Spark Club content"
                sub="Completion counts only — couple answers, visions and goals stay private."
                actions={<Badge tone="sky">Season {stats?.season ?? "—"}</Badge>}
            />

            {error ? <Card className="mb-4 border-red-200"><p className="text-sm text-red-600">{error}</p></Card> : null}
            {notice ? <Card className="mb-4 border-emerald-200"><p className="text-sm text-emerald-700">{notice}</p></Card> : null}

            <Card className="mb-4">
                <h2 className="mb-3 text-sm font-bold text-navy">Completion status</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    <Stat label="Linked couples" value={stats?.linkedCouples} />
                    <Stat label="Lesson 1 complete" value={stats?.lesson1Completed} />
                    <Stat label="Lesson 2 complete" value={stats?.lesson2Completed} />
                    <Stat label="Vision agreed" value={stats?.visionAgreed} />
                    <Stat label="Goal agreed" value={stats?.goalAgreed} />
                </div>
            </Card>

            <Card className="mb-4">
                <h2 className="mb-3 text-sm font-bold text-navy">Guiding words</h2>
                <Field label="Words" hint="Comma or line separated. Couples choose 3 or 4.">
                    <TextArea
                        value={config.guidingWords.join("\n")}
                        onChange={(event) =>
                            patch((draft) => ({
                                ...draft,
                                guidingWords: event.target.value.split(/[\n,]/).map((word) => word.trim()).filter(Boolean),
                            }))
                        }
                    />
                </Field>
                <div className="mt-3">
                    <Button onClick={() => save("guiding_words", { words: config.guidingWords })} disabled={saving === "guiding_words"}>
                        {saving === "guiding_words" ? "Saving…" : "Save words"}
                    </Button>
                </div>
            </Card>

            <Card className="mb-4">
                <h2 className="mb-3 text-sm font-bold text-navy">Goal menu</h2>
                <div className="space-y-3">
                    {config.goalMenu.map((item, index) => (
                        <div key={index} className="grid gap-2 md:grid-cols-[180px_1fr_1fr_auto]">
                            <Input
                                value={item.id}
                                placeholder="id"
                                onChange={(event) =>
                                    patch((draft) => {
                                        draft.goalMenu[index] = { ...item, id: event.target.value };
                                        return draft;
                                    })
                                }
                            />
                            <Input
                                value={item.title}
                                placeholder="Title"
                                onChange={(event) =>
                                    patch((draft) => {
                                        draft.goalMenu[index] = { ...item, title: event.target.value };
                                        return draft;
                                    })
                                }
                            />
                            <Input
                                value={item.description}
                                placeholder="Description"
                                onChange={(event) =>
                                    patch((draft) => {
                                        draft.goalMenu[index] = { ...item, description: event.target.value };
                                        return draft;
                                    })
                                }
                            />
                            <Button
                                variant="ghost"
                                onClick={() =>
                                    patch((draft) => ({
                                        ...draft,
                                        goalMenu: draft.goalMenu.filter((_, i) => i !== index),
                                    }))
                                }
                            >
                                Remove
                            </Button>
                        </div>
                    ))}
                </div>
                <div className="mt-3 flex gap-2">
                    <Button
                        variant="ghost"
                        onClick={() =>
                            patch((draft) => ({
                                ...draft,
                                goalMenu: [...draft.goalMenu, { id: "", title: "", description: "" }],
                            }))
                        }
                    >
                        Add goal
                    </Button>
                    <Button onClick={() => save("goal_menu", { items: config.goalMenu })} disabled={saving === "goal_menu"}>
                        {saving === "goal_menu" ? "Saving…" : "Save menu"}
                    </Button>
                </div>
            </Card>

            <Card className="mb-4">
                <h2 className="mb-3 text-sm font-bold text-navy">Milestones</h2>
                <div className="space-y-3">
                    {config.milestones.map((milestone, index) => (
                        <div key={index} className="grid gap-2 md:grid-cols-[80px_1fr_100px_100px_auto]">
                            <Input
                                type="number"
                                value={milestone.phase}
                                onChange={(event) =>
                                    patch((draft) => {
                                        draft.milestones[index] = { ...milestone, phase: Number(event.target.value) };
                                        return draft;
                                    })
                                }
                            />
                            <Input
                                value={milestone.name}
                                onChange={(event) =>
                                    patch((draft) => {
                                        draft.milestones[index] = { ...milestone, name: event.target.value };
                                        return draft;
                                    })
                                }
                            />
                            <Input
                                type="number"
                                value={milestone.endsYear}
                                onChange={(event) =>
                                    patch((draft) => {
                                        draft.milestones[index] = { ...milestone, endsYear: Number(event.target.value) };
                                        return draft;
                                    })
                                }
                            />
                            <Input
                                type="number"
                                value={milestone.share}
                                onChange={(event) =>
                                    patch((draft) => {
                                        draft.milestones[index] = { ...milestone, share: Number(event.target.value) };
                                        return draft;
                                    })
                                }
                            />
                            <Button
                                variant="ghost"
                                onClick={() =>
                                    patch((draft) => ({
                                        ...draft,
                                        milestones: draft.milestones.filter((_, i) => i !== index),
                                    }))
                                }
                            >
                                Remove
                            </Button>
                        </div>
                    ))}
                </div>
                <div className="mt-3 flex gap-2">
                    <Button
                        variant="ghost"
                        onClick={() =>
                            patch((draft) => ({
                                ...draft,
                                milestones: [...draft.milestones, { phase: draft.milestones.length + 1, name: "", endsYear: 1, share: 0 }],
                            }))
                        }
                    >
                        Add milestone
                    </Button>
                    <Button onClick={() => save("milestones", { phases: config.milestones })} disabled={saving === "milestones"}>
                        {saving === "milestones" ? "Saving…" : "Save milestones"}
                    </Button>
                </div>
            </Card>

            <Card className="mb-4">
                <h2 className="mb-3 text-sm font-bold text-navy">Season calendar</h2>
                <div className="space-y-2">
                    {MONTHS.map((name, index) => {
                        const month = index + 1;
                        const entry = config.season.find((item) => item.month === month);
                        return (
                            <div key={month} className="grid items-center gap-2 md:grid-cols-[120px_1fr]">
                                <span className="text-xs font-semibold text-slate-gray">{name}</span>
                                <Input
                                    value={entry?.activity ?? ""}
                                    placeholder={month === 12 || month === 1 || month === 2 ? "Season break" : "Activity"}
                                    onChange={(event) =>
                                        patch((draft) => {
                                            const others = draft.season.filter((item) => item.month !== month);
                                            draft.season = [...others, { month, activity: event.target.value }].sort((a, b) => a.month - b.month);
                                            return draft;
                                        })
                                    }
                                />
                            </div>
                        );
                    })}
                </div>
                <div className="mt-3">
                    <Button
                        onClick={() =>
                            save("season", {
                                activities: config.season.filter((item) => item.activity.trim() && !(item.month === 12 || item.month === 1 || item.month === 2)),
                            })
                        }
                        disabled={saving === "season"}
                    >
                        {saving === "season" ? "Saving…" : "Save calendar"}
                    </Button>
                </div>
            </Card>

            <Card>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-sm font-bold text-navy">Lesson content</h2>
                    <Select
                        value={lessonIndex}
                        onChange={(event) => setLessonIndex(Number(event.target.value))}
                        className="max-w-xs"
                    >
                        {config.lessons.map((item, index) => (
                            <option key={item.id} value={index}>
                                {item.title || item.id}
                            </option>
                        ))}
                    </Select>
                </div>
                {lesson ? (
                    <div className="space-y-3">
                        <div className="grid gap-3 md:grid-cols-3">
                            <Field label="Lesson id">
                                <Input value={lesson.id} disabled />
                            </Field>
                            <Field label="Month">
                                <Input
                                    type="number"
                                    min={1}
                                    max={12}
                                    value={lesson.month ?? 3}
                                    onChange={(event) => updateLesson({ month: Number(event.target.value) })}
                                />
                            </Field>
                            <Field label="Plan year">
                                <Input
                                    type="number"
                                    min={1}
                                    max={5}
                                    value={lesson.planYear ?? 1}
                                    onChange={(event) => updateLesson({ planYear: Number(event.target.value) })}
                                />
                            </Field>
                        </div>
                        <Field label="Title">
                            <Input value={lesson.title} onChange={(event) => updateLesson({ title: event.target.value })} />
                        </Field>
                        <Field label="Lesson text">
                            <TextArea
                                className="min-h-[180px]"
                                value={lesson.text}
                                onChange={(event) => updateLesson({ text: event.target.value })}
                            />
                        </Field>
                        <Field label="Prompts (JSON)" hint='Example: [{"id":"home","text":"In 5 years, our home feels like..."}]'>
                            <TextArea
                                key={`${lesson.id}-prompts`}
                                className="min-h-[140px] font-mono text-xs"
                                defaultValue={JSON.stringify(lesson.prompts, null, 2)}
                                onChange={(event) => {
                                    try {
                                        const parsed = JSON.parse(event.target.value);
                                        if (Array.isArray(parsed)) updateLesson({ prompts: parsed });
                                    } catch {
                                        // Keep typing; invalid JSON is not applied until it parses.
                                    }
                                }}
                            />
                        </Field>
                        <div className="grid gap-3 md:grid-cols-2">
                            <Field label="Sources (JSON)">
                                <TextArea
                                    key={`${lesson.id}-sources`}
                                    className="min-h-[120px] font-mono text-xs"
                                    defaultValue={JSON.stringify(lesson.sources, null, 2)}
                                    onChange={(event) => {
                                        try {
                                            updateLesson({ sources: JSON.parse(event.target.value) });
                                        } catch {
                                            // Keep typing; invalid JSON is not applied until it parses.
                                        }
                                    }}
                                />
                            </Field>
                            <Field label="Scripture (JSON)">
                                <TextArea
                                    key={`${lesson.id}-scripture`}
                                    className="min-h-[120px] font-mono text-xs"
                                    defaultValue={JSON.stringify(lesson.scripture, null, 2)}
                                    onChange={(event) => {
                                        try {
                                            updateLesson({ scripture: JSON.parse(event.target.value) });
                                        } catch {
                                            // Keep typing; invalid JSON is not applied until it parses.
                                        }
                                    }}
                                />
                            </Field>
                        </div>
                        <Button
                            onClick={() =>
                                save("lesson", {
                                    lesson: {
                                        id: lesson.id,
                                        title: lesson.title,
                                        text: lesson.text,
                                        sources: lesson.sources,
                                        scripture: lesson.scripture,
                                        prompts: lesson.prompts,
                                        month: lesson.month,
                                        planYear: lesson.planYear,
                                    },
                                })
                            }
                            disabled={saving === "lesson"}
                        >
                            {saving === "lesson" ? "Saving…" : "Save lesson"}
                        </Button>
                    </div>
                ) : (
                    <p className="text-sm text-slate-gray">No lessons found.</p>
                )}
            </Card>
        </>
    );
}

function Stat({ label, value }: { label: string; value?: number }) {
    return (
        <div className="rounded-xl border border-gray-100 bg-alice-blue/60 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-gray">{label}</p>
            <p className="mt-1 text-2xl font-black text-navy">{value ?? "—"}</p>
        </div>
    );
}
