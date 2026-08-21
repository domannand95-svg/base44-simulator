export type IntentKind =
  | "RESEARCH"
  | "BUILD"
  | "CREATE"
  | "REVIEW";

export interface Intent {
  readonly id: string;
  readonly artifactId: string;
  readonly evidenceBundleId: string;
  readonly kind: IntentKind;
  readonly description: string;
  readonly requestedBy: string;
  readonly createdAt: string;
}