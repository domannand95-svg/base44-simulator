# Base44 Builder Context

## Objective

Build and maintain the `/archive` Class 0 observation interface already implemented in this repository. Treat the checked-in React application and tests as the executable specification, not as a disposable mock-up.

## Non-negotiable invariants

1. A local file is read only to calculate SHA-256 in the browser. Never upload, rewrite, rename, delete, execute, parse, or persist its bytes without a separately reviewed future capability.
2. Every import becomes a typed `ARTIFACT_IMPORTED` event.
3. Artifact creation must pass through `archiveReducer`, which delegates lifecycle validation to `reduceLifecycle`.
4. A newly imported artifact can only enter `OBSERVED`.
5. Artifact properties and event payloads remain readonly; created artifacts remain frozen.
6. Do not add authority tokens, privileged actions, background execution, external integrations, or direct UI state insertion.
7. Do not weaken the existing lifecycle graph or GOV-001..005 protections.

## Implemented product flow

`Local File -> Web Crypto SHA-256 -> ARTIFACT_IMPORTED -> archiveReducer -> reduceLifecycle -> immutable OBSERVED Artifact -> Archive UI`

The interface includes a functioning file chooser/dropzone, progress feedback while hashing, an artifact grid, selected state, and a metadata inspector. Empty and responsive states are implemented. Tests cover the known SHA-256 vector, valid import, malformed hashes, duplicate aggregate IDs, immutability, and the pre-existing governance rules.

## Explicitly out of scope

- Uploading file contents
- Editing or deleting observed artifacts
- Extraction or interpretation
- Evidence validation or sealing from this view
- Creating intents or review decisions
- Simulation or execution
- Authentication, payments, or external services
- Importing the 4,084 real Digital Archive candidates

## Acceptance commands

```bash
npm test
npm run typecheck
npm run build
```

All three must pass. The production output directory is `dist/`.
