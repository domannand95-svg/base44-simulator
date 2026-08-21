import { createHash } from "crypto";

export interface LedgerEntry {
  readonly index: number;
  readonly previousHash: string;
  readonly payload: string;
  readonly hash: string;
}

function calculateHash(
  index: number,
  previousHash: string,
  payload: string,
): string {
  return createHash("sha256")
    .update(`${index}:${previousHash}:${payload}`, "utf8")
    .digest("hex");
}

export function appendEntry(
  ledger: readonly LedgerEntry[],
  payload: string,
): readonly LedgerEntry[] {
  const index = ledger.length;

  const previousHash =
    index === 0
      ? "GENESIS"
      : ledger[index - 1]!.hash;

  const entry: LedgerEntry = {
    index,
    previousHash,
    payload,
    hash: calculateHash(
      index,
      previousHash,
      payload,
    ),
  };

  return [...ledger, entry];
}

export function verifyLedger(
  ledger: readonly LedgerEntry[],
): boolean {
  for (let index = 0; index < ledger.length; index += 1) {
    const entry = ledger[index];

    if (entry === undefined) {
      return false;
    }

    const expectedPreviousHash =
      index === 0
        ? "GENESIS"
        : ledger[index - 1]!.hash;

    if (entry.index !== index) {
      return false;
    }

    if (entry.previousHash !== expectedPreviousHash) {
      return false;
    }

    const expectedHash = calculateHash(
      entry.index,
      entry.previousHash,
      entry.payload,
    );

    if (entry.hash !== expectedHash) {
      return false;
    }
  }

  return true;
}