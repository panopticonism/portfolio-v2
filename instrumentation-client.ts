import posthog from "posthog-js";

// Only set on Vercel, so local visits aren't tracked.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  posthog.init(key, {
    // Sent through this site (see next.config.js) so ad blockers don't drop it.
    api_host: "/lantern",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-01-30",
    persistence: "memory",
    reuseAnonymousId: true,
    disable_session_recording: true,
  });
}
