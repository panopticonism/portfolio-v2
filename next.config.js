/**
 * PostHog is reached through this site, under a path ad blockers don't know,
 * so visitors with blockers are still counted. Keep the order: the catch-all
 * must come last.
 */
const POSTHOG_PATH = "/lantern";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // PostHog's API paths end with a slash, so only the other paths redirect.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: `/:path((?!${POSTHOG_PATH.slice(1)}/).+)/`,
        destination: "/:path",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: `${POSTHOG_PATH}/static/:path*`,
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: `${POSTHOG_PATH}/array/:path*`,
        destination: "https://eu-assets.i.posthog.com/array/:path*",
      },
      {
        source: `${POSTHOG_PATH}/:path*`,
        destination: "https://eu.i.posthog.com/:path*",
      },
    ];
  },
};

module.exports = nextConfig
