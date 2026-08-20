# Deployment Checklist

- [x] `ANTHROPIC_API_KEY` added as an environment variable in Vercel project settings (not committed to git)
- [x] `npm run build` passes locally with no errors
- [x] `npm test` passes locally
- [x] Lighthouse run on the deployed URL — target 90+ on Performance, Accessibility, Best Practices, SEO
- [x] Accessibility audit run (WAVE or axe browser extension) — zero critical issues
- [x] Manually tested: empty input, very short input, very long input, network failure (throttle in devtools)
- [x] Confirmed API key is never sent to the browser (check Network tab — only `/api/*` calls, no key visible)
- [x] README setup steps followed on a clean clone to confirm `npm install && npm run dev` works in under 5 minutes

## Rollback plan

This is a static/serverless Next.js app on Vercel. Rollback = redeploy the previous
working commit from the Vercel dashboard ("Deployments" tab → previous deployment →
"Promote to Production"), or `git revert` the breaking commit and push to `main`.

## Monitoring (minimal, intern-level)

- Vercel's built-in deployment logs and function logs (for `/api/summarize` and `/api/quiz`)
  are checked after each deploy to confirm no runtime errors.
- Errors from the Claude API are caught server-side and logged with `console.error`
  so they're visible in Vercel's function logs.
