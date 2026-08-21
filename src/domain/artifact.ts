export type ArtifactState =
  | "OBSERVED"
  | "EXTRACTED"
  | "VALIDATED";

export interface Artifact {
  readonly id: string;
  readonly state: ArtifactState;
  readonly source: string;
  readonly observedAt: string;
  readonly name: string;
  readonly mimeType: string;
  readonly sha256: string;
}

export interface CreateArtifactInput {
  readonly id: string;
  readonly source: string;
  readonly observedAt: string;
  readonly name: string;
  readonly mimeType: string;
  readonly sha256: string;
}

const SHA_256_PATTERN = /^[a-f0-9]{64}$/;

export function createArtifact(input: CreateArtifactInput): Artifact {
  if (!SHA_256_PATTERN.test(input.sha256)) {
    throw new Error("Artifact SHA-256 must be 64 lowercase hexadecimal characters");
  }

  return Object.freeze({
    ...input,
    state: "OBSERVED" as const,
  });
}
