export type GovernanceEventType =
  | "ARTIFACT_IMPORTED"
  | "EXTRACTION_COMPLETED"
  | "EVIDENCE_SEALED"
  | "INTENT_CREATED"
  | "REVIEW_REQUESTED"
  | "DECISION_RECORDED";

interface BaseGovernanceEvent {
  readonly id: string;
  readonly type: GovernanceEventType;
  readonly aggregateId: string;
  readonly occurredAt: string;
}

export interface ArtifactImportedPayload {
  readonly source: string;
  readonly name: string;
  readonly mimeType: string;
  readonly sha256: string;
}

export interface ArtifactImportedEvent extends BaseGovernanceEvent {
  readonly type: "ARTIFACT_IMPORTED";
  readonly payload: ArtifactImportedPayload;
}

export interface LifecycleGovernanceEvent extends BaseGovernanceEvent {
  readonly type: Exclude<GovernanceEventType, "ARTIFACT_IMPORTED">;
  readonly payload?: never;
}

export type GovernanceEvent =
  | ArtifactImportedEvent
  | LifecycleGovernanceEvent;
