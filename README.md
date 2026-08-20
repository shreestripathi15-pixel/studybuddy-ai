# StudyBuddy AI

Paste your study notes → get an instant AI-generated summary and a
practice quiz to test yourself. Built as a frontend capstone project.

**Live URL:** https://studybuddy-ai-theta-lake.vercel.app
**Repo:** https://github.com/shreestripathi15-pixel/studybuddy-ai

## Problem it solves

Students often have long, messy notes and no quick way to check if they
actually understood the material. StudyBuddy AI condenses notes into a
clean summary and generates a short multiple-choice quiz from the same
content, so revision takes minutes instead of hours.

**Who it's for:** students revising from lecture notes or textbook chapters.

**Why this idea:** it uses AI to solve a real, everyday problem (not just
a wrapper around a chatbot) and is small enough to build and polish
properly in a week.

## Setup & run instructions

```bash
git clone <your-repo-url>
cd studybuddy-ai
npm install
cp .env.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000. Get a free Claude API key at
[console.anthropic.com](https://console.anthropic.com).

## Architecture overview

```
app/
  page.tsx              → main UI: textarea + Summarize/Quiz buttons
  api/summarize/route.ts → server route, calls Claude, returns a text summary
  api/quiz/route.ts      → server route, calls Claude, returns structured JSON quiz
components/
  NotesInput.tsx    → accessible textarea for pasting notes
  SummaryCard.tsx   → renders the summary
  QuizCard.tsx      → interactive quiz (select answers, submit, see score)
  LoadingState.tsx  → aria-live loading indicator
  ErrorState.tsx    → error message + retry button
lib/
  claude.ts       → lazily-created Anthropic client (server-only, key never
                     reaches the browser)
  validation.ts   → pure function validating notes length (unit tested)
  types.ts        → shared TypeScript types
tests/
  validation.test.ts → unit tests for lib/validation.ts
```

Data flow: browser → `fetch('/api/summarize' | '/api/quiz')` → Next.js API
route (server-side, has the API key) → Anthropic API → JSON response →
rendered in `SummaryCard` / `QuizCard`.

## AI integration explained

- **Where:** two server-side API routes (`/api/summarize`, `/api/quiz`)
  call the Claude API via the official `@anthropic-ai/sdk`. The API key
  lives only in server environment variables — it's never sent to the
  client.
- **What prompt:** the summarize route uses a system prompt instructing
  Claude to produce a concise bullet-point summary under 200 words. The
  quiz route uses a stricter system prompt that forces Claude to return
  **only valid JSON** matching a fixed shape (`{ questions: [...] }`),
  which the route then parses and validates before sending it to the
  browser.
- **Why this design:** structured JSON output means the frontend never
  has to guess at Claude's formatting — if parsing fails, the user sees
  a clear "try again" error instead of a broken UI.

## Known limitations & future improvements

- Quiz JSON parsing assumes Claude follows the schema; a malformed
  response currently surfaces as a generic error rather than an
  automatic retry.
- No persistence — notes/summary/quiz are lost on refresh. A future
  version could save sessions (e.g. via localStorage or a database).
- Only supports plain text notes; PDFs or images aren't supported yet.
- No streaming — summary/quiz appear only once fully generated. Could
  add streaming responses for a snappier feel on long notes.

## Testing evidence

- Unit tests for the validation logic: `npm test` (see
  `tests/validation.test.ts`) — covers empty input, too-short input,
  too-long input, and valid input.
- Manually tested: empty submit, very short notes, very long notes,
  and a simulated network failure (via browser devtools throttling) to
  confirm the error + retry UI works.

## Performance & accessibility audit

- Run Lighthouse (Chrome DevTools → Lighthouse tab) against the
  deployed URL; target 90+ across Performance, Accessibility, Best
  Practices, SEO.
- Run a WAVE or axe DevTools scan on the deployed URL; the app uses
  semantic HTML, labelled form controls, `aria-live` regions for
  loading/error states, visible focus rings, and a skip-to-content
  link to meet WCAG 2.1 AA.
- _Document your actual scores and one concrete fix you made here
  after running the audit yourself._
  **Actual scores:** Performance: 99, Accessibility: 100, Best Practices: 100, SEO: 100 (tested on Vercel deployment, mobile).

## Deployment & operation

See [`DEPLOYMENT_CHECKLIST.md`](./DEPLOYMENT_CHECKLIST.md) for the
filled-out deployment checklist, failure/error-state behavior, and
rollback plan.

## Reflection

See [`REFLECTION.md`](./REFLECTION.md).

## Resources & setup used

- AI integration: [Claude API](https://console.anthropic.com)
- Deployment: [Vercel](https://vercel.com)
- Testing: [Vitest](https://vitest.dev)
