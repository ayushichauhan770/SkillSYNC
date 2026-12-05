import { useRef, useState } from "react";
import { FileUp, Trash2 } from "lucide-react";
import { formatBytes } from "../utils/format";
import { validateResumeFile } from "../utils/validation";

export default function FileDrop({ file, onFile, onClear, error, disabled }) {
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);

  function take(next) {
    const problem = validateResumeFile(next);
    onFile(next, problem);
  }

  return (
    <div
      className={`drop${over ? " is-over" : ""}${error ? " is-error" : ""}${file && !error ? " is-ready" : ""}`}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        const next = event.dataTransfer.files?.[0];
        if (next) take(next);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        hidden
        onChange={(event) => {
          const next = event.target.files?.[0];
          if (next) take(next);
          event.target.value = "";
        }}
      />
      {file ? (
        <div className="file-row">
          <div>
            <strong>{file.name}</strong>
            <p className="muted">{formatBytes(file.size)} · PDF</p>
          </div>
          <button type="button" className="icon-btn" aria-label="Remove file" onClick={onClear} disabled={disabled}>
            <Trash2 size={16} />
          </button>
        </div>
      ) : (
        <div>
          <div className="icon-blob" style={{ margin: "0 auto 12px" }}>
            <FileUp size={18} />
          </div>
          <strong>Drop a text-based PDF resume</strong>
          <p className="muted">or browse from this device. Maximum size 5 MB.</p>
          <button type="button" className="btn btn--secondary" style={{ marginTop: 14 }} onClick={() => inputRef.current?.click()}>
            Browse file
          </button>
        </div>
      )}
    </div>
  );
}
