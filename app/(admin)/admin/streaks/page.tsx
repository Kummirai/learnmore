"use client";

import { useState } from "react";
import { AdminHeader, Badge, Button } from "@/components/admin/ui";
import { LuFlame, LuSearch, LuX, LuHistory } from "react-icons/lu";

type Member = {
    id: string;
    name: string;
    email: string;
    prayerStreak: number;
};

type MemberProfile = {
    id: string;
    name: string;
    email: string;
    image: string | null;
    role: string;
    phone: string | null;
    club: string | null;
    clubSlug: string | null;
    age: number | null;
    gender: string | null;
    location: string | null;
    skills: string[];
    interests: string[];
    createdAt: string | null;
};

type MemberStats = {
    prayerStreak: number;
    prayerDayCount: number;
    lessonsCompleted: number;
    coursesStarted: number;
    skillsCompleted: number;
    skillsEnrolled: number;
    prayerRequests: number;
    eventsJoined: number;
    groupsJoined: number;
    savedItems: number;
};

type MemberActivity = {
    _id?: string;
    type: string;
    section: string | null;
    itemTitle: string | null;
    createdAt: string | null;
};

type DetailData = {
    user: MemberProfile;
    prayerStreak: number;
    prayerDayCount: number;
    prayerRecentDays: string[];
    stats: MemberStats;
    recentActivity: MemberActivity[];
};

type LogItem = {
    _id: string;
    section: string;
    itemTitle: string;
    actorName: string;
    userName: string;
    createdAt: string;
};

type RestoreTarget = {
    userId: string;
    name: string;
    section: "prayer";
    current: number;
};

const ACTIVITY_LABELS: Record<string, string> = {
    pray: "Prayed for a request",
    prayer_request: "Prayer request",
    help_reply: "Help reply",
    help_status: "Help status",
    group_join: "Joined a group",
    social_join: "Community join",
    event_rsvp: "Event RSVP",
    job_apply: "Applied for a job",
    skill_connect: "Connected on a skill",
    streak_restore: "Streak restored",
    bookmark: "Saved an item",
    announcement: "Announcement",
    appraisal_submitted: "Submitted appraisal",
    volunteer_assigned: "Volunteer assigned",
    onboarding_induction: "Onboarding",
};

const activityLabel = (type: string) => ACTIVITY_LABELS[type] || type.replace(/_/g, " ");

const formatDate = (iso: string | null) => {
    if (!iso) return "—";
    try {
        return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    } catch {
        return "—";
    }
};

function profileRows(user: MemberProfile): { label: string; value: string }[] {
    const rows: { label: string; value: string }[] = [];
    if (user.phone) rows.push({ label: "Phone", value: user.phone });
    if (user.club) rows.push({ label: "Club", value: user.club });
    if (user.age !== null && user.age !== undefined) rows.push({ label: "Age", value: String(user.age) });
    if (user.gender) rows.push({ label: "Gender", value: user.gender });
    if (user.location) rows.push({ label: "Location", value: user.location });
    if (user.skills.length) rows.push({ label: "Skills", value: user.skills.join(", ") });
    if (user.interests.length) rows.push({ label: "Interests", value: user.interests.join(", ") });
    rows.push({ label: "Joined", value: formatDate(user.createdAt) });
    return rows;
}

function StatTile({ label, value, unit }: { label: string; value: string; unit?: string }) {
    return (
        <div className="rounded-xl bg-alice-blue/50 border border-gray-100 px-3 py-2">
            <p className="text-lg font-bold text-navy leading-tight">{value}</p>
            <p className="text-[11px] text-gray-500">{label}</p>
            {unit ? <p className="text-[10px] text-gray-400">{unit}</p> : null}
        </div>
    );
}

export default function AdminStreaksPage() {
    return (
  <section
      className="flex-1 px-4 py-10 md:py-14"
      style={{ background: "linear-gradient(115deg, #f5f8fb 0%, #eff5f9 60%, #f5f8fb 100%)" }}
  >
      <div className="max-w-5xl mx-auto">
          <StreaksBody />
      </div>
  </section>
    );
}

function StreaksBody() {
    const [query, setQuery] = useState("");
    const [members, setMembers] = useState<Member[] | null>(null);
    const [searchMsg, setSearchMsg] = useState("");
    const [detail, setDetail] = useState<DetailData | null>(null);
    const [target, setTarget] = useState<RestoreTarget | null>(null);
    const [targetValue, setTargetValue] = useState("");
    const [busy, setBusy] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [logs, setLogs] = useState<LogItem[] | null>(null);

    const search = async (e?: React.FormEvent) => {
        e?.preventDefault();
        setError("");
        setSuccess("");
        const q = query.trim();
        if (q.length < 2) return;
        setMembers(null);
        setSearchMsg("");
        try {
            const res = await fetch(`/api/admin/streaks?search=${encodeURIComponent(q)}`);
            const json = await res.json();
            if (!res.ok) {
                setSearchMsg(typeof json?.error === "string" ? json.error : "Search failed.");
                setMembers([]);
                return;
            }
            setMembers(Array.isArray(json?.data) ? json.data : []);
            if (Array.isArray(json?.data) && json.data.length === 0) {
                setSearchMsg(`No members match "${q}".`);
            }
        } catch {
            setSearchMsg("Search failed. Try again.");
            setMembers([]);
        }
    };

    const showDetail = async (id: string) => {
        setError("");
        try {
            const res = await fetch(`/api/admin/streaks?userId=${encodeURIComponent(id)}`);
            const json = await res.json();
            if (!res.ok) {
                setError(typeof json?.error === "string" ? json.error : "Couldn't load member.");
                return;
            }
            setDetail(json?.data ?? null);
        } catch {
            setError("Couldn't load member details.");
        }
    };

    const loadLogs = async () => {
        setError("");
        if (logs) {
            setLogs(null);
            return;
        }
        try {
            const res = await fetch("/api/admin/streaks?logs=1");
            const json = await res.json();
            if (!res.ok) {
                setError(typeof json?.error === "string" ? json.error : "Couldn't load logs.");
                return;
            }
            setLogs(Array.isArray(json?.data) ? json.data : []);
        } catch {
            setError("Couldn't load logs.");
        }
    };

    const openRestore = (userId: string, name: string, current: number) => {
        setTarget({ userId, name, section: "prayer", current });
        setTargetValue(String(current));
        setError("");
        setSuccess("");
    };

    const doRestore = async () => {
        if (!target) return;
        const n = Number(targetValue);
        if (!Number.isInteger(n) || n < 0 || n > 3650) {
            setError("Target must be a whole number between 0 and 3650.");
            return;
        }
        setBusy(target.userId);
        setError("");
        setSuccess("");
        try {
            const res = await fetch("/api/admin/streaks", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    userId: target.userId,
                    prayerStreak: n,
                }),
            });
            const json = await res.json();
            if (!res.ok) {
                setError(typeof json?.error === "string" ? json.error : "Restore failed.");
                return;
            }
            setSuccess(`Prayer streak set to ${n} day${n === 1 ? "" : "s"} for ${target.name}.`);
            setTarget(null);
            // Refresh results (and detail panel, if open) to show the new value.
            if (detail && detail.user.id === target.userId) void showDetail(target.userId);
            if (members) {
                setMembers((prev) =>
                    (prev ?? []).map((m) =>
                        m.id === target.userId ? { ...m, prayerStreak: n } : m,
                    ),
                );
            }
            setLogs(null);
        } catch {
            setError("Restore failed. Try again.");
        } finally {
            setBusy(null);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-5 md:p-7">
            <AdminHeader
                eyebrow="Members"
                title="Members"
                sub="Search members to view their profile, activity and streaks — and repair a prayer streak when needed."
                actions={
                    <div className="flex flex-wrap items-center gap-3">
                        <form onSubmit={search} className="relative">
                            <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search members…"
                                className="w-56 rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-700 focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20 transition"
                            />
                        </form>
                        <Button variant="ghost" onClick={loadLogs}>
                            <LuHistory className="text-sm" /> {logs ? "Hide logs" : "Recent restores"}
                        </Button>
                    </div>
                }
            />

            {success && <p className="mb-4 rounded-lg bg-gold-50 text-gold-700 text-sm px-4 py-2.5">{success}</p>}
            {error && <p className="mb-4 rounded-lg bg-red-50 text-red-600 text-sm px-4 py-2.5">{error}</p>}

            {logs && (
                <div className="mb-6 rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="border-b border-gray-100 bg-alice-blue/60 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-slate-gray">
                        Recent streak restores
                    </div>
                    <ul className="divide-y divide-gray-50 text-sm">
                        {logs.length === 0 && <li className="px-4 py-3 text-slate-gray">No restores yet.</li>}
                        {logs.map((l) => (
                            <li key={l._id} className="px-4 py-2.5 flex items-center justify-between gap-4">
                                <span className="text-gray-700">
                                    <span className="font-semibold text-navy capitalize">{l.section}</span> {l.itemTitle.toLowerCase().replace(/^prayer |^reading /, "")}
                                    <span className="text-gray-400"> · for {l.userName}</span>
                                </span>
                                <span className="text-xs text-gray-400 shrink-0">
                                    {l.actorName} · {new Date(l.createdAt).toLocaleDateString(undefined, {month: "short", day: "numeric"})}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="overflow-x-auto rounded-2xl border border-gray-100">
                <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 text-[11px] uppercase tracking-widest text-slate-gray bg-alice-blue/60">
                            <th className="px-4 py-3 font-semibold">Member</th>
                            <th className="px-4 py-3 font-semibold">Prayer streak</th>
                            <th className="px-4 py-3 text-right font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(members ?? []).map((m) => (
                            <tr key={m.id} className="border-b border-gray-50 last:border-0 hover:bg-alice-blue/40 transition-colors">
                                <td className="px-4 py-3.5">
                                    <span className="font-semibold text-navy">{m.name}</span>
                                    <div className="text-xs text-gray-400">{m.email}</div>
                                </td>
                                <td className="px-4 py-3.5">
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                                        <LuFlame className={m.prayerStreak > 0 ? "text-amber-500" : "text-gray-300"} />
                                        {m.prayerStreak} days
                                    </span>
                                </td>
                                <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                    <button
                                        onClick={() => openRestore(m.id, m.name, m.prayerStreak)}
                                        disabled={busy === m.id}
                                        className="rounded-lg btn-signin px-3 py-1.5 text-xs font-semibold text-white hover:brightness-95 transition disabled:opacity-40"
                                    >
                                        Restore prayer
                                    </button>
                                    <button
                                        onClick={() => showDetail(m.id)}
                                        className="ml-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-alice-blue transition"
                                    >
                                        Details
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {members !== null && members.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-4 py-10 text-center text-sm text-slate-gray">
                                    {searchMsg}
                                </td>
                            </tr>
                        )}
                        {members === null && (
                            <tr>
                                <td colSpan={3} className="px-4 py-10 text-center text-sm text-slate-gray">
                                    {searchMsg || "Search for a member by name or email to get started."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {detail && (
                <div className="mt-6 rounded-2xl border border-gray-100 p-4 sm:p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                            {detail.user.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={detail.user.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                            ) : (
                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white font-bold">
                                    {(detail.user.name || "?").charAt(0).toUpperCase()}
                                </span>
                            )}
                            <div>
                                <h3 className="font-bold text-navy">{detail.user.name}</h3>
                                <p className="text-xs text-gray-400">{detail.user.email || "No email"}</p>
                            </div>
                        </div>
                        <button onClick={() => setDetail(null)} aria-label="Close details" className="text-gray-400 hover:text-gray-600">
                            <LuX />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-gray">Profile</p>
                            <dl className="rounded-xl border border-gray-100 divide-y divide-gray-50 text-sm">
                                {profileRows(detail.user).length === 0 && (
                                    <div className="px-4 py-3 text-slate-gray">No extra profile details on record.</div>
                                )}
                                {profileRows(detail.user).map((row) => (
                                    <div key={row.label} className="flex items-start justify-between gap-4 px-4 py-2.5">
                                        <dt className="text-gray-400">{row.label}</dt>
                                        <dd className="text-right font-medium text-gray-700">{row.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div>
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-gray">Engagement</p>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                <StatTile label="Prayer streak" value={`${detail.stats.prayerStreak}`} unit="days" />
                                <StatTile label="Lessons" value={`${detail.stats.lessonsCompleted}`} unit={`${detail.stats.coursesStarted} courses`} />
                                <StatTile label="Skills done" value={`${detail.stats.skillsCompleted}`} unit={`of ${detail.stats.skillsEnrolled}`} />
                                <StatTile label="Prayer requests" value={`${detail.stats.prayerRequests}`} />
                                <StatTile label="Events joined" value={`${detail.stats.eventsJoined}`} />
                                <StatTile label="Community" value={`${detail.stats.groupsJoined}`} />
                                <StatTile label="Saved items" value={`${detail.stats.savedItems}`} />
                            </div>
                        </div>
                    </div>

                    <div className="mt-4">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-gray">Recent activity</p>
                        <ul className="rounded-xl border border-gray-100 divide-y divide-gray-50 text-sm">
                            {detail.recentActivity.length === 0 && (
                                <li className="px-4 py-3 text-slate-gray">No recent activity.</li>
                            )}
                            {detail.recentActivity.map((item, index) => (
                                <li key={item._id ?? `${item.type}-${index}`} className="flex items-center justify-between gap-4 px-4 py-2.5">
                                    <span className="min-w-0 text-gray-700">
                                        <span className="block truncate font-medium text-navy">{item.itemTitle || activityLabel(item.type)}</span>
                                        <span className="text-xs text-gray-400">{activityLabel(item.type)}</span>
                                    </span>
                                    <span className="shrink-0 text-xs text-gray-400">{formatDate(item.createdAt)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                        <Button variant="accent" onClick={() => openRestore(detail.user.id, detail.user.name, detail.prayerStreak)}>
                            Restore prayer streak
                        </Button>
                    </div>
                </div>
            )}

            {target && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-navy">Restore {target.section} streak</h3>
                            <button onClick={() => setTarget(null)} aria-label="Close" className="text-gray-400 hover:text-gray-600">
                                <LuX />
                            </button>
                        </div>
                        <p className="text-sm text-slate-gray mb-1">Member</p>
                        <p className="font-semibold text-navy mb-4">{target.name}</p>
                        <label className="block text-[11px] font-semibold uppercase tracking-widest text-slate-gray mb-1.5">
                            Target days
                        </label>
                        <input
                            type="number"
                            min={0}
                            max={3650}
                            value={targetValue}
                            onChange={(e) => setTargetValue(e.target.value)}
                            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 shadow-sm outline-none transition focus:border-cyan focus:ring-2 focus:ring-cyan/20"
                        />
                        <p className="mt-2 text-xs text-gray-400">Backfills the last {targetValue || "0"} days of completed {target.section} activity for this member.</p>
                        <div className="mt-5 flex items-center justify-end gap-2">
                            <Button variant="ghost" onClick={() => setTarget(null)} disabled={busy === target.userId}>Cancel</Button>
                            <Button onClick={doRestore} disabled={busy === target.userId}>
                                {busy === target.userId ? "Restoring…" : "Restore"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            <p className="mt-4 text-xs text-gray-400">
                Streak history is computed from the member&apos;s logs. Done in the admin — the change is permanent.
            </p>
        </div>
    );
}