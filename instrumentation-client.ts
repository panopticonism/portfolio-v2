import posthog from "posthog-js";

// Only set on Vercel, so local visits aren't tracked.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    defaults: "2026-01-30",
    persistence: "memory",
    disable_session_recording: true,
  });
}
