# FleetPulse

A real-time fleet tracking dashboard — live map updates, rider status and idle
detection, and natural-language querying over the fleet.

> Personal portfolio project built to demonstrate real-time tracking architecture.
> All rider data is **simulated**. Not affiliated with any employer or company.

Full architecture notes, screenshots, and a demo link land in a later step. For now
this repo contains the project scaffold.

## Tech stack

| Concern       | Choice                           |
| ------------- | -------------------------------- |
| Build         | Vite 8                           |
| UI            | React 19 + TypeScript (strict)   |
| Styling       | Chakra UI v3                     |
| Testing       | Vitest + Testing Library + jsdom |
| Lint / format | oxlint + Prettier                |

## Getting started

Requires Node 20.19+ (see `.nvmrc`).

```bash
npm install
cp .env.example .env   # optional until the AI query step
npm run dev
```

## Scripts

| Script                  | Purpose                            |
| ----------------------- | ---------------------------------- |
| `npm run dev`           | Start the dev server               |
| `npm run build`         | Typecheck and build for production |
| `npm run preview`       | Serve the production build locally |
| `npm run typecheck`     | TypeScript, no emit                |
| `npm run lint`          | oxlint                             |
| `npm run format`        | Prettier, write                    |
| `npm test`              | Run the test suite once            |
| `npm run test:watch`    | Tests in watch mode                |
| `npm run test:coverage` | Tests with a V8 coverage report    |
| `npm run validate`      | Everything CI runs, in one command |

## CI/CD

`.github/workflows/ci.yml` runs on every push and pull request to `main`:

1. **validate** — typecheck, lint, format check, tests with coverage, production build.
   The coverage report is uploaded as a build artifact.
2. **deploy** — `needs: validate`, so a red build never reaches production. Pushes to
   `main` deploy to the live URL; pull requests get a disposable preview URL, surfaced
   in the Actions run summary.

The deploy job builds with `vercel build` and ships with `vercel deploy --prebuilt`, so
the bundle that reaches production is the same artifact CI validated rather than a
second, separately-built one.

### Deployment setup

Deployment is driven by GitHub Actions, **not** by Vercel's Git integration. Running
both would deploy every push twice, so turn the Vercel one off:
Vercel project → Settings → Git → disconnect the repository (or set Ignored Build Step
to `exit 0`).

Create the Vercel project once, locally:

```bash
npm install --global vercel
vercel link          # creates .vercel/project.json (git-ignored)
```

Then add three repository secrets under Settings → Secrets and variables → Actions:

| Secret              | Where to find it                     |
| ------------------- | ------------------------------------ |
| `VERCEL_TOKEN`      | Vercel → Account Settings → Tokens   |
| `VERCEL_ORG_ID`     | `.vercel/project.json` → `orgId`     |
| `VERCEL_PROJECT_ID` | `.vercel/project.json` → `projectId` |

Any `VITE_*` variables (such as `VITE_GEMINI_API_KEY`) belong in the Vercel project's
environment settings, not in GitHub. The workflow's `vercel pull` step fetches them at
build time, so a dashboard deploy and a CI deploy inline identical values.

## Project structure

```
src/
├── components/     UI components (`ui/` holds design-system primitives)
├── config/         Environment parsing and app constants
├── hooks/          Reusable React hooks
├── services/       Data sources and external APIs (simulation, Gemini)
├── theme/          Chakra design tokens and semantic colors
├── types/          Shared TypeScript types and ambient declarations
└── test/           Test setup and the provider-wrapped render helper
```

## License

MIT
