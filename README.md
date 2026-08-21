# Base44 Governance Archive Simulator

A working Class 0 observation application for importing local files as immutable archive records. File bytes stay in the browser: the app calculates a SHA-256 digest locally, emits `ARTIFACT_IMPORTED`, validates the transition through the deterministic governance reducer, and projects the resulting `OBSERVED` artifact.

This repository is intentionally public-safe. It contains source code and synthetic test fixtures only—no archive candidates, private records, credentials, authority tokens, or production data.

## What works

- Local file selection and drag-and-drop
- Browser-side SHA-256 over the actual file bytes
- Typed immutable `ARTIFACT_IMPORTED` events
- Reducer-enforced `null -> OBSERVED` lifecycle creation
- Duplicate aggregate and malformed hash rejection
- Artifact grid, selection, and metadata inspection
- Responsive React interface
- Automated governance, archive, hashing, type, and production-build checks

## Governance boundary

The archive is observation-only. It has no file mutation, deletion, execution, extraction, validation, proposal, review, simulation, or authority-granting path. The browser does not retain source bytes. UI state is a projection of events processed by the core reducer.

The frozen core baseline is commit `3e9bf78` (`feat(core): establish deterministic governance state engine`). The archive milestone extends that boundary additively; it does not weaken the GOV-001..005 protections or modify the allowed transition graph.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To verify the repository:

```bash
npm test
npm run typecheck
npm run build
```

## Import into Base44

1. Import this public GitHub repository using Base44's Git/GitHub import flow.
2. Use `BASE44_CONTEXT.md` as the builder brief.
3. Preserve the event and reducer boundary when Base44 creates or changes screens.
4. Configure the project as a Vite/React application: install with `npm install` and build with `npm run build`; output is `dist/`.

No paid builder feature is assumed by this repository. If Base44 gates Git import or deployment behind a subscription, purchase approval remains a separate human decision.

## Project context

This prototype is related to—but does not mutate or control—the operational sequence recorded elsewhere:

- BKI PR #21 awaits mandatory human review by Adam (`ajstark-ualr`); 4,084 Digital Archive candidates remain preserved and unmutated.
- Sovereign Knowledge Workbench PR #6 is a downstream dependency.
- Sovereign Knowledge Workbench PR #7 is a downstream dependent pilot.

Those statuses are context only and confer no authority on this application.

## License

MIT. See `LICENSE`.
