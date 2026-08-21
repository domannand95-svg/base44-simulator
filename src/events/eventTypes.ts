export type GovernanceEventType =
  | "ARTIFACT_IMPORTED"
  | "EXTRACTION_COMPLETED"
  | "EVIDENCE_SEALED"
  | "INTENT_CREATED"
  | "REVIEW_REQUESTED"
  | "DECISION_RECORDED";

export interface GovernanceEvent {
  readonly id: string;
  readonly type: GovernanceEventType;
  readonly aggregateId: string;
  readonly occurredAt: string;
}