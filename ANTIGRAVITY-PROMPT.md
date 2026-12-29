# ZDOTS Jobs — Antigravity Build Prompt (FINAL, 2026-12-29)

Build the ZDOTS Jobs website exactly from the FINAL design only.
- Figma file: "ZDOTS Jobs — Landing Page", page: "FINAL — Antigravity"
- Design file on Desktop: ZDOTS-JOBS-FINAL-ANTIGRAVITY.svg
- Ignore every older design/version. Do not invent a different design.

## Design system
- Black background (#0B0B0F), cards #15151D, border #262633, ZDOTS blue #3A5DFF, white text, gray #A7A7B8
- Font: Inter. Logo text: "zdots jobs" (zdots white, jobs blue, blue dot)
- Domain: jobs.zdots.net (job.zdots.net redirects to it)

## Pages (all in the final design)
Desktop: Landing, Login, Apply as Talent, Talent Dashboard, Jobs, Job Details, My Applications, Public Profile, Admin Dashboard, Talent Directory, Edit Profile, Post a Job (admin), Settings & FAQ.
Mobile: separate mobile screens for landing, login, apply, dashboard, jobs, job details, applications, profile, admin.

## Mobile navigation — liquid frosted (exact)
Floating rounded pill at bottom, matte frosted glass: background rgba(24,24,28,0.66), backdrop-filter blur(24px) saturate(145%), border 1px rgba(255,255,255,0.085). Inside, a white translucent liquid indicator rgba(255,255,255,0.13) that slides with spring physics, morphs while dragging/swiping across the pill, and snaps on release. Items: Home, Jobs, Applied, Profile — icon + label. Reference: Downloads/liquid_frosted_floating_bottom_nav.html. No blue highlight.

## Animation
Hero fade/slide-up, scroll-reveal cards, hover lift + blue glow, 200ms page fade, dashboard count-up + skeleton loading, status badge pop/pulse, mobile slide-up sheets. Everything under 400ms, respect prefers-reduced-motion. Nothing may overlap or hide behind another element; check mobile spacing above the floating nav.

## Product rules (phase 1)
ZDOTS's own verified talent pool only. Talent applies with portfolio/rate/availability; admin verifies; only admin posts jobs/tasks; application statuses pending/shortlisted/selected/rejected; public profiles hide phone/email; admin rates after work. No company job posts, no payments/escrow, no in-site chat, no CV builder/AI matching, no paid plans/ads, no mobile app.

## Hosting (free)
Cloudflare Pages + Supabase free tier (DB/auth/storage) + GitHub auto-deploy + Cloudflare Web Analytics. External portfolio links. ৳0/month to start.
