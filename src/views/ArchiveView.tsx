import { useMemo, useReducer } from "react";
import { archiveReducer, initialArchiveState } from "../archive/archiveReducer";
import { ArtifactGrid } from "../components/archive/ArtifactGrid";
import { FileDropzone } from "../components/archive/FileDropzone";
import { MetadataInspector } from "../components/archive/MetadataInspector";
import type { ArtifactImportedEvent } from "../events/eventTypes";

export function ArchiveView() {
  const [state, dispatch] = useReducer(archiveReducer, initialArchiveState);
  const selected = useMemo(
    () => state.artifacts.find((artifact) => artifact.id === state.selectedArtifactId) ?? null,
    [state.artifacts, state.selectedArtifactId],
  );

  function importArtifact(file: File, sha256: string) {
    const id = crypto.randomUUID();
    const event: ArtifactImportedEvent = Object.freeze({
      id: crypto.randomUUID(),
      type: "ARTIFACT_IMPORTED",
      aggregateId: id,
      occurredAt: new Date().toISOString(),
      payload: Object.freeze({
        source: "local-file",
        name: file.name,
        mimeType: file.type || "application/octet-stream",
        sha256,
      }),
    });
    dispatch({ type: "EVENT_RECEIVED", event });
    dispatch({ type: "ARTIFACT_SELECTED", artifactId: id });
  }

  const count = state.artifacts.length;

  return (
    <>
      <a className="skip-link" href="#archive-main">Skip to archive</a>
      <main id="archive-main">
        <header>
          <p className="eyebrow">Class 0 · Observation only</p>
          <h1>Archive</h1>
          <p className="archive-count" aria-live="polite">
            {count === 0 ? "No artifacts observed yet." : `${count} artifact${count === 1 ? "" : "s"} observed.`}
          </p>
        </header>
        <FileDropzone onImport={importArtifact} />
        <div className="archive-layout">
          <section aria-label="Observed material">
            <h2>Observed material</h2>
            <ArtifactGrid
              artifacts={state.artifacts}
              selectedId={state.selectedArtifactId}
              onSelect={(artifactId) => dispatch({ type: "ARTIFACT_SELECTED", artifactId })}
            />
          </section>
          <MetadataInspector artifact={selected} />
        </div>
      </main>
    </>
  );
}
