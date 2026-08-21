import { useState } from "react";
import { ArchiveView } from "./views/ArchiveView";
import { WorkbenchView } from "./views/WorkbenchView";

export function App() {
  const [view, setView] = useState<"archive" | "workbench">("archive");
  return <><nav className="app-nav" aria-label="Primary"><strong>Base44 Archive</strong><div>
    <button aria-current={view === "archive" ? "page" : undefined} onClick={() => setView("archive")}>Archive</button>
    <button aria-current={view === "workbench" ? "page" : undefined} onClick={() => setView("workbench")}>Workbench</button>
  </div></nav>{view === "archive" ? <ArchiveView /> : <WorkbenchView />}</>;
}
