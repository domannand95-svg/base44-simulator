import { describe, expect, it, vi } from "vitest";
import { companionClient } from "../src/companion/client";

const connection = { baseUrl: "http://127.0.0.1:8765", token: "temporary" };

describe("local companion client", () => {
  it("rejects non-loopback companion addresses", async () => {
    await expect(companionClient.health({ ...connection, baseUrl: "https://example.com" })).rejects.toThrow("127.0.0.1");
  });

  it("never sends an authorization receipt during execution", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ status: "staged" }) });
    vi.stubGlobal("fetch", fetchMock);
    await companionClient.executePlan(connection, "plan-1");
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining("/plan-1/execute"), expect.objectContaining({ body: "{}" }));
    const request = fetchMock.mock.calls[0]?.[1] as RequestInit;
    expect(JSON.parse(request.body as string)).toEqual({});
    vi.unstubAllGlobals();
  });
});
