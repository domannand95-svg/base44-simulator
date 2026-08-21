export interface CompanionConnection {
  baseUrl: string;
  token: string;
}

export interface CompanionHealth {
  status: "ok";
  authority: "none";
  loopback_only: true;
  staging: Record<string, number>;
}

export interface StagingPlan {
  plan_id: string;
  operation: "stage_copy";
  source_path: string;
  staged_path: string;
  source_sha256: string;
  source_size: number;
  authority: "none";
}

function endpoint(connection: CompanionConnection, path: string): string {
  const url = new URL(connection.baseUrl);
  if (url.protocol !== "http:" || url.hostname !== "127.0.0.1") {
    throw new Error("The companion must use http://127.0.0.1");
  }
  return new URL(path, `${url.origin}/`).toString();
}

async function request<T>(connection: CompanionConnection, path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(endpoint(connection, path), {
    ...init,
    headers: { Authorization: `Bearer ${connection.token}`, "Content-Type": "application/json" },
  });
  const value = await response.json() as T | { error: string };
  if (!response.ok) throw new Error("error" in (value as object) ? (value as { error: string }).error : "Companion request failed");
  return value as T;
}

export const companionClient = {
  health: (connection: CompanionConnection) => request<CompanionHealth>(connection, "/v1/health"),
  reviews: (connection: CompanionConnection) => request<{ items: unknown[]; integrity: unknown }>(connection, "/v1/reviews?limit=100"),
  createPlan: (connection: CompanionConnection, sourcePath: string, stagingRoot: string) =>
    request<StagingPlan>(connection, "/v1/staging/plans", {
      method: "POST", body: JSON.stringify({ source_path: sourcePath, staging_root: stagingRoot }),
    }),
  executePlan: (connection: CompanionConnection, planId: string) =>
    request<{ status: string }>(connection, `/v1/staging/plans/${encodeURIComponent(planId)}/execute`, {
      method: "POST", body: "{}",
    }),
};
