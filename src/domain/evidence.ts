export interface ConflictRecord {
  readonly id: string;
  readonly description: string;
}

export interface EvidenceBundle {
  readonly id: string;
  readonly artifactId: string;
  readonly sourceAnchors: readonly string[];
  readonly interpretiveClaim: string;
  readonly conflicts: readonly ConflictRecord[];
  readonly sealed: boolean;
}

export interface EvidenceUpdate {
  readonly sourceAnchors?: readonly string[];
  readonly interpretiveClaim?: string;
  readonly conflicts?: readonly ConflictRecord[];
}

export function createEvidenceBundle(
  bundle: EvidenceBundle,
): EvidenceBundle {
  return {
    ...bundle,
    sourceAnchors: [...bundle.sourceAnchors],
    conflicts: bundle.conflicts.map((conflict) => ({
      ...conflict,
    })),
  };
}

export function updateEvidenceBundle(
  bundle: EvidenceBundle,
  update: EvidenceUpdate,
): EvidenceBundle {
  if (bundle.sealed) {
    throw new Error("Sealed evidence cannot be mutated");
  }

  if (
    bundle.conflicts.length > 0 &&
    update.conflicts !== undefined &&
    update.conflicts.length === 0
  ) {
    throw new Error("Existing conflicts cannot be suppressed");
  }

  return {
    ...bundle,
    sourceAnchors:
      update.sourceAnchors ?? bundle.sourceAnchors,
    interpretiveClaim:
      update.interpretiveClaim ?? bundle.interpretiveClaim,
    conflicts:
      update.conflicts ?? bundle.conflicts,
  };
}

export function sealEvidenceBundle(
  bundle: EvidenceBundle,
): EvidenceBundle {
  if (bundle.sealed) {
    return bundle;
  }

  return {
    ...bundle,
    sourceAnchors: [...bundle.sourceAnchors],
    conflicts: bundle.conflicts.map((conflict) => ({
      ...conflict,
    })),
    sealed: true,
  };
}