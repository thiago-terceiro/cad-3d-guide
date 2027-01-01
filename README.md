# Agentic Hardware Lab — Zero-GUI Mechanical CAD, Physics & 3D Printing

Interactive single-page technical guide and simulation playground teaching engineers how to design mechanical parts, run physics/FEA verification, and slice for 3D printing directly from AI coding harnesses (Claude Code, Codex, Cursor, Antigravity) using Python and MCP servers.

> **Live Website:** [https://thiago-terceiro.github.io/cad-3d-guide/](https://thiago-terceiro.github.io/cad-3d-guide/)
>
> **AI-Readable Index (`llms.txt`):** [https://thiago-terceiro.github.io/cad-3d-guide/llms.txt](https://thiago-terceiro.github.io/cad-3d-guide/llms.txt) (source: [`public/llms.txt`](public/llms.txt))

## Interactive Modules

- **Start Here — Zero-to-Print Beginner Guide (`BeginnerStartGuide`)** — Fully localized (`en`, `pt-BR`, `es`) zero-prerequisite onboarding for **Android / iPhone / iPad**, **Windows PC**, and **Mac**, featuring a 3-step plain-language flow, copyable starter prompts, a first-print `.stl` checklist (with printer & print-shop options), and an 8-term plain-English glossary.
- **Hero Architecture Schematic (`HeroArchitectureMap`)** — Enlarged 5-stage 60fps closed-loop SVG schematic simulating the autonomous hardware loop (`Harness Prompt` → `Code-CAD MCP` → `Visual & Topological Gate` → `Physics & FEA Verifier` → `Headless CLI Slicer`), with a cubic-Bézier self-correction feedback loop (`Gate 3 → Stage 2`), pause/resume, playback speed controls (`0.5x`, `1x`, `2x`), auto-cycle toggle, timeline scrubber, direct phase jump pills, live MCP JSON-RPC stream console, stage verification inspector, and MCP/CLI deep-dive modal.
- **Live Parametric Code-CAD Studio (`CodeCadStudio`)** — Split-pane `build123d` Python editor paired with a Three.js 3D preview viewport, orthographic 4-view toggles (Iso, Top, Front, Right), real printable ASCII STL export, and clearly labeled STEP/3MF header preview templates (full B-Rep STEP/3MF runs in Python `build123d` / `Mesher`).
- **Physics & FEA Sandbox (`PhysicsFeaSandbox`)** — Optional dual-mode `MuJoCo` planetary gear kinematics simulation and `CalculiX` (`ccx`) von Mises stress heatmap.
- **G-Code Slicer Analyzer (`SlicerAnalyzer`)** — Optional layer 1–240 horizontal slicing visualizer with gyroid infill, >45° overhang detection, and DFM wrapper / OrcaSlicer `--export-statistics` JSON telemetry.
- **Technology Stack Guide (`TechStackGuide`)** — Comparisons of Code-CAD kernels, MCP vs. CLI workflows, physics engines, FEA solvers, and headless slicers with pros, cons, and alternatives.
- **5-Step Curriculum (`CurriculumStepper`)** — Copyable MCP client configs (`.mcp.json`, `.cursor/mcp.json`, `config.toml`, `mcp_config.json`), Python scripts, and system prompts.
- **Everyday Parametric 3D Printing Gallery (`GeneralExamplesPage`)** — Fully localized (`en`, `pt-BR`, `es`) Three.js gallery with plain-English AI prompts and `build123d` Python scripts (Threaded Jar & Knurled Cap, Print-in-Place Articulated Hinge, and Modular Desk Cable Organizer).
- **Internationalization & Accessibility** — Full `en` / `pt-BR` / `es` localization across navigation, beginner quickstart, and 3D examples, custom WCAG-focused design system, and automated desktop + mobile `@axe-core/playwright` verification.

## Tech Stack

- **Package Manager:** `pnpm@12.21.0` (`node >= 22.12`)
- **Runtime & Bundler:** React 19.3, TypeScript 7.0, Vite 8.3, Tailwind CSS 4.3, Three.js 0.187, `lucide-react`
- **Linting & Formatting:** Biome 2.6
- **Unit & Component Testing:** Vitest 5.1, React Testing Library, `@vitest/coverage-v8`
- **E2E & Accessibility Testing:** Playwright 1.65, `@axe-core/playwright`

## Local Development

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

## Verification & Build Scripts

```bash
pnpm run lint           # Biome check (lint + format + import sorting)
pnpm run typecheck      # TypeScript strict check (tsc -b)
pnpm run test:unit      # Vitest unit & component tests
pnpm run test:coverage  # Vitest with coverage thresholds
pnpm run build          # Type-check & production build (base: "/")
pnpm run test:e2e       # Playwright E2E + Axe-Core checks against ./dist
pnpm run test:all       # Full lint, typecheck, coverage, build, and E2E pipeline
```

## Deployment (GitHub Pages)

Pushing to `main` (or manually dispatching the workflow) triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which uses `pnpm/action-setup` (automatically matching `packageManager` in `package.json`), runs `pnpm run lint`, `pnpm run test:unit`, and `pnpm run build` with `GITHUB_PAGES=true` (setting Vite `base` to `"/cad-3d-guide/"`), and deploys `./dist` to GitHub Pages.

To reproduce the GitHub Pages build locally:

```bash
GITHUB_PAGES=true pnpm run build
```

On Windows PowerShell:

```powershell
$env:GITHUB_PAGES="true"; pnpm run build
```

> **Note:** Build without `GITHUB_PAGES=true` before running `pnpm run test:e2e`, since Playwright previews `./dist` at `http://127.0.0.1:4173/`.
