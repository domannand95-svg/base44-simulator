import { describe, expect, it } from "vitest";

import {
  createEvidenceBundle,
  sealEvidenceBundle,
  updateEvidenceBundle,
} from "../src/domain/evidence";
import { appendEntry, verifyLedger } from "../src/ledger/hashChain";
import {
  assertTransition,
  canTransition,
} from "../src/events/stateMachine";

describe("governance lifecycle transitions", () => {
  it("allows the defined lifecycle path", () => {
    expect(canTransition("OBSERVED", "EXTRACTED")).toBe(true);
    expect(canTransition("EXTRACTED", "VALIDATED")).toBe(true);
    expect(canTransition("VALIDATED", "PROPOSED")).toBe(true);
    expect(canTransition("PROPOSED", "REVIEWED")).toBe(true);
    expect(
      canTransition("REVIEWED", "SIMULATED_RECORDED"),
    ).toBe(true);
  });

  it("rejects authority inflation", () => {
    expect(() =>
      assertTransition("VALIDATED", "REVIEWED"),
    ).toThrow(
      "Illegal lifecycle transition: VALIDATED -> REVIEWED",
    );
  });

  it("rejects proposal shortcutting", () => {
    expect(() =>
      assertTransition("PROPOSED", "SIMULATED_RECORDED"),
    ).toThrow(
      "Illegal lifecycle transition: PROPOSED -> SIMULATED_RECORDED",
    );
  });
});

describe("evidence governance", () => {
  it("rejects mutation after evidence is sealed", () => {
    const evidence = createEvidenceBundle({
      id: "evidence-001",
      artifactId: "artifact-001",
      sourceAnchors: ["source-001"],
      interpretiveClaim: "Initial claim",
      conflicts: [],
      sealed: false,
    });

    const sealed = sealEvidenceBundle(evidence);

    expect(() =>
      updateEvidenceBundle(sealed, {
        interpretiveClaim: "Changed claim",
      }),
    ).toThrow("Sealed evidence cannot be mutated");
  });

  it("rejects suppression of an existing conflict", () => {
    const evidence = createEvidenceBundle({
      id: "evidence-002",
      artifactId: "artifact-002",
      sourceAnchors: ["source-002"],
      interpretiveClaim: "Claim with conflict",
      conflicts: [
        {
          id: "conflict-001",
          description: "Source disagreement",
        },
      ],
      sealed: false,
    });

    expect(() =>
      updateEvidenceBundle(evidence, {
        conflicts: [],
      }),
    ).toThrow("Existing conflicts cannot be suppressed");
  });
});

describe("prototype ledger", () => {
  it("accepts an intact hash chain", () => {
    let ledger = appendEntry([], "first");
    ledger = appendEntry(ledger, "second");

    expect(verifyLedger(ledger)).toBe(true);
  });

  it("detects tampering", () => {
    let ledger = appendEntry([], "first");
    ledger = appendEntry(ledger, "second");

    const tampered = ledger.map((entry, index) =>
      index === 0
        ? {
            ...entry,
            payload: "tampered",
          }
        : entry,
    );

    expect(verifyLedger(tampered)).toBe(false);
  });
});