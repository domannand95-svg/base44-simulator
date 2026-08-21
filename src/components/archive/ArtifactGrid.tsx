import type { Artifact } from "../../domain/artifact";

interface ArtifactGridProps {
  readonly artifacts: readonly Artifact[];
  readonly selectedId: string | null;
  readonly onSelect: (id: string) => void;
}

export function ArtifactGrid({ artifacts, selectedId, onSelect }: ArtifactGridProps) {
  if (artifacts.length === 0) return <p className="empty">No artifacts observed.</p>;

  return (
    <div className="artifact-grid" role="list" aria-label="Observed artifacts">
      {artifacts.map((artifact) => (
        <div role="listitem" key={artifact.id}>
          <button
            type="button"
            className={artifact.id === selectedId ? "artifact-card selected" : "artifact-card"}
            aria-pressed={artifact.id === selectedId}
            aria-label={`${artifact.name}, ${artifact.mimeType}, state ${artifact.state}`}
            onClick={() => onSelect(artifact.id)}
          >
            <strong>{artifact.name}</strong>
            <span>{artifact.mimeType}</span>
            <span className="state">{artifact.state}</span>
          </button>
        </div>
      ))}
    </div>
  );
}
