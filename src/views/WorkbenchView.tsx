import { useState } from "react";
import { companionClient, type CompanionConnection, type CompanionHealth, type StagingPlan } from "../companion/client";

export function WorkbenchView() {
  const [connection, setConnection] = useState<CompanionConnection>({ baseUrl: "http://127.0.0.1:8765", token: "" });
  const [health, setHealth] = useState<CompanionHealth | null>(null);
  const [reviewCount, setReviewCount] = useState<number | null>(null);
  const [sourcePath, setSourcePath] = useState("");
  const [stagingRoot, setStagingRoot] = useState("");
  const [plan, setPlan] = useState<StagingPlan | null>(null);
  const [sealed, setSealed] = useState(false);
  const [notice, setNotice] = useState("The companion is disconnected.");
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    try { await action(); } catch (error) { setNotice(error instanceof Error ? error.message : "Request failed"); }
    finally { setBusy(false); }
  }

  const connect = () => run(async () => {
    const [nextHealth, reviews] = await Promise.all([companionClient.health(connection), companionClient.reviews(connection)]);
    setHealth(nextHealth); setReviewCount(reviews.items.length); setNotice("Connected to the localhost companion.");
  });
  const preview = () => run(async () => {
    setSealed(false);
    setPlan(await companionClient.createPlan(connection, sourcePath, stagingRoot));
    setNotice("Preview created. No file operation has occurred.");
  });
  const execute = () => run(async () => {
    if (!plan) return;
    const result = await companionClient.executePlan(connection, plan.plan_id);
    setSealed(result.status === "staged");
    setNotice(`${result.status}. Authorization was requested and verified locally.`);
  });

  return (
    <main id="workbench-main">
      <header><p className="eyebrow">Governed local companion</p><h1>Workbench</h1>
        <p className="archive-count">Status, review, and reversible staging. The browser holds no authority receipt.</p></header>
      <section className="forge-flow" aria-label="Bounded research harness">
        {["Ingest", "Extract", "Propose", "Pre-flight", "Human review", "Authorize", "Ledger"].map((label, index) =>
          <div key={label} className={index === 0 ? "stage observed" : index < 4 ? "stage bronze" : "stage locked"}>
            <span>{index + 1}</span><strong>{label}</strong><small>{index === 0 ? "Available" : index === 3 ? "Preview only" : "Governed"}</small>
          </div>)}
      </section>
      <section className="panel" aria-labelledby="connection-title">
        <div className="panel-heading"><div><h2 id="connection-title">Local connection</h2><p>Use the address and temporary token printed by the desktop companion.</p></div>
          <span className={`connection-pill ${health ? "connected" : ""}`}>{health ? "Connected" : "Disconnected"}</span></div>
        <div className="form-grid">
          <label>Companion address<input value={connection.baseUrl} onChange={(event) => setConnection({ ...connection, baseUrl: event.target.value })} /></label>
          <label>Temporary token<input type="password" autoComplete="off" value={connection.token} onChange={(event) => setConnection({ ...connection, token: event.target.value })} /></label>
        </div>
        <button className="primary" disabled={busy || !connection.token} onClick={connect}>Connect locally</button>
        <p className="notice" aria-live="polite">{notice}</p>
      </section>
      <section className="status-grid" aria-label="Workbench status">
        <article className="metric"><span>Authority</span><strong>{health?.authority ?? "none"}</strong></article>
        <article className="metric"><span>Review candidates</span><strong>{reviewCount ?? "—"}</strong></article>
        <article className="metric"><span>Network scope</span><strong>{health?.loopback_only ? "This device" : "—"}</strong></article>
      </section>
      <section className="panel" aria-labelledby="staging-title">
        <div className="panel-heading"><div><h2 id="staging-title">Staging-plan preview</h2><p>Creates a deterministic preview only. Your source remains untouched.</p></div><span className="class-pill">Reversible copy</span></div>
        <div className="form-grid">
          <label>Source file path<input value={sourcePath} onChange={(event) => setSourcePath(event.target.value)} /></label>
          <label>Staging folder<input value={stagingRoot} onChange={(event) => setStagingRoot(event.target.value)} /></label>
        </div>
        <button className="primary" disabled={busy || !health || !sourcePath || !stagingRoot} onClick={preview}>Create preview</button>
        {plan && <div className="plan-preview"><h3>Transparent Glass pre-flight</h3><dl><dt>Operation</dt><dd>Copy to staging</dd><dt>Source SHA-256</dt><dd className="hash">{plan.source_sha256}</dd><dt>Destination</dt><dd>{plan.staged_path}</dd><dt>Authority</dt><dd>{plan.authority}</dd></dl>
          <button className="authorize" disabled={busy} onClick={execute}>Request local authorization and stage copy</button>
          <p className="guardrail">This sends no receipt. The companion must obtain and verify a separate receipt locally.</p></div>}
        {sealed && <div className="gold-seal" role="status"><span>Authorization Receipt v3</span><strong>Human jurisdiction verified · staged and ledgered</strong></div>}
      </section>
    </main>
  );
}
