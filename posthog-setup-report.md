# PostHog post-wizard report

The wizard has completed a deep integration of PostHog into the Magnify (JobPilot) Next.js App Router project. Client-side tracking is initialized via `instrumentation-client.ts` using the recommended Next.js 15.3+ pattern. A reverse proxy is configured in `next.config.ts` to route PostHog ingestion through `/ingest` to improve reliability. A server-side PostHog client (`lib/posthog-server.ts`) handles event capture in Server Actions and API routes. Homepage CTA components were converted to client components to enable click tracking. User identification happens server-side on successful OAuth sign-in, tying PostHog events to known users from first login.

| Event | Description | File |
|---|---|---|
| `cta_clicked` | User clicked a primary CTA button (Get Started or Find Your First Match) on the homepage hero section. Properties: `label`, `location`. | `components/homepage/Hero.tsx` |
| `cta_clicked` | User clicked a primary CTA button on the bottom CTA section of the homepage. Properties: `label`, `location`. | `components/homepage/Features.tsx` |
| `cta_clicked` | User clicked the "Start for free" button in the top navbar. Properties: `label`, `location`. | `components/layout/Navbar.tsx` |
| `oauth_initiated` | User clicked a sign-in button to initiate OAuth login with a provider (Google or GitHub). Properties: `provider`. | `actions/auth.ts` |
| `user_signed_in` | User successfully completed OAuth flow and was redirected to the dashboard. Properties: `provider`. | `app/api/auth/callback/route.ts` |
| `oauth_error` | OAuth flow failed at init, callback, or code exchange. Properties: `step`, `reason`. | `actions/auth.ts`, `app/api/auth/callback/route.ts` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics (wizard) — Dashboard](https://us.posthog.com/project/247854/dashboard/1797141)
- [Sign-up Conversion Funnel (wizard)](https://us.posthog.com/project/247854/insights/PFkQszHd)
- [Daily Sign-ins (wizard)](https://us.posthog.com/project/247854/insights/G0Vr3wPg)
- [CTA Clicks by Location (wizard)](https://us.posthog.com/project/247854/insights/hKZZpVyj)
- [OAuth Errors (wizard)](https://us.posthog.com/project/247854/insights/et8gy9ip)
- [OAuth Provider Breakdown (wizard)](https://us.posthog.com/project/247854/insights/XCYiFAqY)

## Verify before merging

- [ ] Run a full production build (`npm run build`) and fix any lint or type errors introduced by the generated code.
- [ ] Run the test suite — call sites that were rewritten or instrumented may need updated mocks or fixtures.
- [ ] Add `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` to `.env.example` and any bootstrap scripts so collaborators know what to set.
- [ ] Wire source-map upload (`posthog-cli sourcemap` or your bundler's upload step) into CI so production stack traces de-minify.
- [ ] Confirm the returning-visitor path also calls `identify` — currently identification only occurs on fresh sign-in; returning sessions loaded from cookies will be anonymous until they sign in again.

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.
