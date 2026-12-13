/**
 * Latest published Android build for the Relate app — the single source of
 * truth behind GET /api/app-version (which the mobile app polls on launch)
 * and behind every "Download the app" button on the site, so all surfaces
 * always point at the same build.
 *
 * On every release:
 *   1. Bump LATEST_VERSION below and the mobile app's `expo.version`.
 *   2. Build the APK, then publish it as a GitHub Release on
 *      Kummirai/learnmore (public, so the asset downloads without a login)
 *      with tag `vX.Y.Z` and the asset named `relate-world-vX.Y.Z.apk` —
 *      both are derived from LATEST_VERSION, so the URL lines up
 *      automatically.
 *   3. Paste the release notes below.
 *
 * The APK never enters the git tree (release assets are hosted outside it),
 * so Netlify never ships a 100 MB binary with the site.
 */
export type AppVersionInfo = {
    latestVersion: string;
    minSupportedVersion: string;
    apkUrl: string;
    releaseNotes: string;
    forceUpdate: boolean;
};

const LATEST_VERSION = "1.0.7";

/** Release-asset URL for a given version — GitHub serves it as an attachment. */
export const LATEST_APK_URL =
    `https://github.com/Kummirai/learnmore/releases/download/v${LATEST_VERSION}/relate-world-v${LATEST_VERSION}.apk`;

export const APP_VERSION: AppVersionInfo = {
    latestVersion: LATEST_VERSION,
    minSupportedVersion: "1.0.0",
    apkUrl: LATEST_APK_URL,
    releaseNotes:
        "• Club Chat redesigned after WhatsApp, with smoother scrolling, unread badges and Android bubble fixes\n• Club Chat now lives in the main tab bar, replacing the old Library\n• Smart Saver: a new nine-lesson Pulse savings course with readings and interactive activities\n• Stress & Emotional Wellbeing added as a skill, with a linked accountability partner\n• New Connection skill lessons on the shared skills engine\n• Pulse Partners: choose your goals, send and manage invitations, and track progress with your partner\n• Skill pages now show your linked partner's photos and per-level artwork\n• Board Minutes: attendance tracking, RSVPs and edit permissions\n• Club data now loads from club-specific endpoints, with a cleaner club hero\n• Publishing Library retired, plus faster partner polling, cached version checks and WebP skill images",
    forceUpdate: false,
};
