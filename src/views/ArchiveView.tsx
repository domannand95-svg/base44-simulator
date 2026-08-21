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
  }

  return (
    <main>
      <header><p className="eyebrow">CLASS 0 · OBSERVATION ONLY</p><h1>Archive</h1></header>
      <FileDropzone onImport={importArtifact} />
      <div className="archive-layout">
        <section><h2>Observed material</h2><ArtifactGrid artifacts={state.artifacts} selectedId={state.selectedArtifactId} onSelect={(artifactId) => dispatch({ type: "ARTIFACT_SELECTED", artifactId })} /></section>
        <MetadataInspector artifact={selected} />
      </div>
    </main>
  );
}
