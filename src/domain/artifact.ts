export type ArtifactState =
  | "OBSERVED"
  | "EXTRACTED"
  | "VALIDATED";

export interface Artifact {
  readonly id: string;
  readonly state: ArtifactState;
  readonly source: string;
  readonly observedAt: string;
}