import { createArtifact, type Artifact } from "../domain/artifact";
import type { ArtifactImportedEvent } from "../events/eventTypes";
import { reduceLifecycle } from "../events/reducer";

export interface ArchiveState {
  readonly artifacts: readonly Artifact[];
  readonly selectedArtifactId: string | null;
}

export type ArchiveAction =
  | { readonly type: "EVENT_RECEIVED"; readonly event: ArtifactImportedEvent }
  | { readonly type: "ARTIFACT_SELECTED"; readonly artifactId: string | null };

export const initialArchiveState: ArchiveState = Object.freeze({
  artifacts: Object.freeze([]),
  selectedArtifactId: null,
});

export function archiveReducer(
  state: ArchiveState,
  action: ArchiveAction,
): ArchiveState {
  if (action.type === "ARTIFACT_SELECTED") {
    return { ...state, selectedArtifactId: action.artifactId };
  }

  const { event } = action;
  const lifecycle = reduceLifecycle(null, event);
  if (lifecycle !== "OBSERVED") {
    throw new Error(`Imported artifact must be OBSERVED, received ${lifecycle}`);
  }
  if (state.artifacts.some((artifact) => artifact.id === event.aggregateId)) {
    throw new Error(`Artifact already exists: ${event.aggregateId}`);
  }

  const artifact = createArtifact({
    id: event.aggregateId,
    source: event.payload.source,
    observedAt: event.occurredAt,
    name: event.payload.name,
    mimeType: event.payload.mimeType,
    sha256: event.payload.sha256,
  });

  return { ...state, artifacts: Object.freeze([...state.artifacts, artifact]) };
}
