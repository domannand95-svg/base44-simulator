import type { Artifact } from "../../domain/artifact";

export function MetadataInspector({ artifact }: { readonly artifact: Artifact | null }) {
  if (!artifact) {
    return (
      <aside className="inspector" aria-label="Artifact metadata">
        <h2>Ground truth</h2>
        <p>Select an artifact to inspect metadata.</p>
      </aside>
    );
  }

  return (
    <aside className="inspector" aria-label="Artifact metadata" aria-live="polite">
      <h2>Ground truth</h2>
      <dl>
        <dt>Name</dt><dd>{artifact.name}</dd>
        <dt>Media type</dt><dd>{artifact.mimeType}</dd>
        <dt>State</dt><dd><span className="state-pill">{artifact.state}</span></dd>
        <dt>Observed</dt><dd>{artifact.observedAt}</dd>
        <dt>Source</dt><dd>{artifact.source}</dd>
        <dt>SHA-256</dt><dd className="hash">{artifact.sha256}</dd>
      </dl>
    </aside>
  );
}
