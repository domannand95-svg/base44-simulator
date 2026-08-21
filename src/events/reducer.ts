import type { GovernanceEvent } from "./eventTypes";
import {
  assertTransition,
  type LifecycleState,
} from "./stateMachine";

const eventTargets: Readonly<
  Partial<Record<GovernanceEvent["type"], LifecycleState>>
> = {
  ARTIFACT_IMPORTED: "OBSERVED",
  EXTRACTION_COMPLETED: "EXTRACTED",
  EVIDENCE_SEALED: "VALIDATED",
  INTENT_CREATED: "PROPOSED",
  DECISION_RECORDED: "REVIEWED",
};

export function reduceLifecycle(
  current: LifecycleState | null,
  event: GovernanceEvent,
): LifecycleState {
  const target = eventTargets[event.type];

  if (target === undefined) {
    return current ?? "OBSERVED";
  }

  if (current === null) {
    if (event.type !== "ARTIFACT_IMPORTED") {
      throw new Error(
        `Lifecycle must begin with ARTIFACT_IMPORTED, received ${event.type}`,
      );
    }

    return "OBSERVED";
  }

  assertTransition(current, target);

  return target;
}