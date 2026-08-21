export type ReviewDecision =
  | "APPROVED"
  | "REJECTED"
  | "CHANGES_REQUESTED";

export interface ReviewRecord {
  readonly id: string;
  readonly intentId: string;
  readonly reviewerId: string;
  readonly decision: ReviewDecision;
  readonly rationale: string;
  readonly conflictDeclared: boolean;
  readonly reviewedAt: string;
}