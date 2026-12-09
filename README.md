# Tiler

**TypeScript + React + three.js + React Three Fiber + Vite + WebGL**

Tiler is a set of animated canvas experiments, each painted into a tile that repeats across the page as a flat, zoomable background. The background is transparent, so the page beneath it shows through.

It is being set up, and the experiments are to come. So far the page is a sunset sky of its own, with Tiler's name and a line on what it is over it. Between the two lies the layer the background is to be drawn on: a transparent canvas over the whole window, which draws nothing yet.

## Running it locally

You need [Node.js](https://nodejs.org) 22.12 or later, and a browser with WebGL 2. Then, in a clone of this repository, run `npm install`, followed by `npm run dev`, and open the address it prints.

## Scripts

- `npm run dev` serves the app, with hot reload
- `npm run build` type-checks, then makes the production build in `dist/`
- `npm run preview` serves that build
- `npm run lint` runs Oxlint with its type-aware rules, and `npm run lint:fix` applies its fixes
- `npm run typecheck` type-checks on its own

## Stack

| | |
| --- | --- |
| [TypeScript](https://www.typescriptlang.org) | Strict types across the whole app |
| [React](https://react.dev) | Components for the page and its canvas layer |
| [three.js](https://threejs.org) | Rendering, with its WebGL renderer |
| [React Three Fiber](https://r3f.docs.pmnd.rs) | The three.js scene, written as React components |
| [Vite](https://vite.dev) | The dev server and the production build |
| [WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API) | The GPU API three.js renders with |

Around them is Oxlint for linting.

## Workflow

- **Reviewed before it's committed.** Every batch of work goes through `/commit`, a [Claude Code skill](.claude/skills/commit/SKILL.md) that serves as the final code review. It's adapted from a shared [baseline](https://github.com/snovakow/Claude-Skills/tree/main/skills/commit), and it runs in a fresh thread, so the review starts without the author's assumptions. It reads every changed line for bugs, React Three Fiber and three.js pitfalls, type and lint escapes, new dependencies, leftovers and anything that shouldn't be public. Then it runs the checks, splits the work into focused commits with descriptive messages, and keeps this README accurate.
- **Versioned checkpoints.** Versions start at 0.0.0 and count up by what each release holds: the middle number for a feature, the last for anything less, and the first for a milestone. Each reviewed batch ends with a version commit, which marks where the next review starts and adds the release's notes to the changelog.
- **Current dependencies.** Packages and tools track their latest releases, and each review reports anything that has fallen behind.
- **Branches.** Work lands on `development` and reaches `main` by merge once it has settled.

## Credits

- [three.js](https://threejs.org), which renders the background.
- [React Three Fiber](https://r3f.docs.pmnd.rs), from Poimandres.
