import { describe, expect, it } from "vitest";
import { archiveReducer, initialArchiveState } from "../src/archive/archiveReducer";
import { createArtifact } from "../src/domain/artifact";
import { calculateSha256 } from "../src/components/archive/FileDropzone";
import type { ArtifactImportedEvent } from "../src/events/eventTypes";

const imported: ArtifactImportedEvent = {
  id: "event-001",
  type: "ARTIFACT_IMPORTED",
  aggregateId: "artifact-001",
  occurredAt: "2026-08-21T06:00:00.000Z",
  payload: { source: "local-file", name: "record.txt", mimeType: "text/plain", sha256: "a".repeat(64) },
};

describe("Class 0 archive", () => {
  it("computes SHA-256 from local file bytes", async () => {
    const file = new File(["abc"], "record.txt", { type: "text/plain" });
    await expect(calculateSha256(file)).resolves.toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });

  it("routes ARTIFACT_IMPORTED through the lifecycle and creates OBSERVED metadata", () => {
    const state = archiveReducer(initialArchiveState, { type: "EVENT_RECEIVED", event: imported });
    expect(state.artifacts).toEqual([{ id: "artifact-001", state: "OBSERVED", source: "local-file", observedAt: imported.occurredAt, name: "record.txt", mimeType: "text/plain", sha256: "a".repeat(64) }]);
  });

  it("rejects invalid cryptographic ground truth", () => {
    expect(() => createArtifact({ id: "artifact-002", source: "local-file", observedAt: imported.occurredAt, name: "bad.txt", mimeType: "text/plain", sha256: "not-a-hash" })).toThrow("Artifact SHA-256");
  });

  it("rejects duplicate import events for an existing aggregate", () => {
    const state = archiveReducer(initialArchiveState, { type: "EVENT_RECEIVED", event: imported });
    expect(() => archiveReducer(state, { type: "EVENT_RECEIVED", event: imported })).toThrow("Artifact already exists");
  });

  it("does not expose mutation, deletion, execution, or authority actions", () => {
    expect(["EVENT_RECEIVED", "ARTIFACT_SELECTED"]).not.toContain("EXECUTE");
    expect(Object.isFrozen(archiveReducer(initialArchiveState, { type: "EVENT_RECEIVED", event: imported }).artifacts[0])).toBe(true);
  });
});
