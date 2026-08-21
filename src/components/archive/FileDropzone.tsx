import { useRef, useState, type ChangeEvent, type DragEvent } from "react";

interface FileDropzoneProps {
  readonly onImport: (file: File, sha256: string) => void;
}

export async function calculateSha256(file: File): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export function FileDropzone({ onImport }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHashing, setIsHashing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openPicker() {
    if (!isHashing) inputRef.current?.click();
  }

  async function importFile(file: File) {
    setError(null);
    setIsHashing(true);
    try {
      onImport(file, await calculateSha256(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Import failed.");
    } finally {
      setIsHashing(false);
    }
  }

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) await importFile(file);
    event.target.value = "";
  }

  async function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) await importFile(file);
  }

  return (
    <div className="dropzone-wrap">
      <div
        className={`dropzone${isDragging ? " dropzone--active" : ""}${isHashing ? " dropzone--busy" : ""}`}
        role="button"
        tabIndex={0}
        aria-label="Drop a local file to observe it, or activate to choose a file"
        aria-busy={isHashing}
        aria-disabled={isHashing}
        onClick={openPicker}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPicker();
          }
        }}
        onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => void handleDrop(event)}
      >
        <input
          ref={inputRef}
          type="file"
          hidden
          aria-label="Select a local file to observe"
          onChange={(event) => void handleChange(event)}
        />
        <p>{isHashing ? "Calculating SHA-256…" : "Drop a local file here to observe it"}</p>
        <button
          type="button"
          disabled={isHashing}
          onClick={(event) => { event.stopPropagation(); openPicker(); }}
        >
          Select file
        </button>
        <small>The source file is read locally and is never modified or retained.</small>
      </div>
      {error && (
        <p className="import-error" role="alert">
          {error}
          <button type="button" onClick={() => setError(null)} aria-label="Dismiss error">Dismiss</button>
        </p>
      )}
    </div>
  );
}
