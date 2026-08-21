export type LifecycleState =
  | "OBSERVED"
  | "EXTRACTED"
  | "VALIDATED"
  | "PROPOSED"
  | "REVIEWED"
  | "SIMULATED_RECORDED";

const allowedTransitions: Readonly<
  Record<LifecycleState, readonly LifecycleState[]>
> = {
  OBSERVED: ["EXTRACTED"],
  EXTRACTED: ["VALIDATED"],
  VALIDATED: ["PROPOSED"],
  PROPOSED: ["REVIEWED"],
  REVIEWED: ["SIMULATED_RECORDED"],
  SIMULATED_RECORDED: [],
};

export function canTransition(
  from: LifecycleState,
  to: LifecycleState,
): boolean {
  return allowedTransitions[from].includes(to);
}

export function assertTransition(
  from: LifecycleState,
  to: LifecycleState,
): void {
  if (!canTransition(from, to)) {
    throw new Error(`Illegal lifecycle transition: ${from} -> ${to}`);
  }
}