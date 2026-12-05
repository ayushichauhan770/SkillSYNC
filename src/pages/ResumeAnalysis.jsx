import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import FileDrop from "../components/FileDrop";
import Button from "../components/Button";
import { useWorkspace } from "../context/WorkspaceContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks/useUi";
import { runSampleAnalysis } from "../services/analysisService";
import { formatBytes, formatWhen } from "../utils/format";

const stages = ["Checking the PDF", "Preparing the sample skill profile", "Saving results in this browser"];

export default function ResumeAnalysis() {
  const { workspace, completeAnalysis, clearAnalysis } = useWorkspace();
  const { notify } = useToast();
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  const timer = useRef(null);
  usePageTitle("Resume Analysis");

  useEffect(() => () => window.clearInterval(timer.current), []);

  function onFile(next, problem) {
    if (problem) {
      setFile(null);
      setError(problem);
      setPhase("error");
      notify({ type: "error", title: "File not accepted", message: problem });
      return;
    }
    setFile(next);
    setError("");
    setPhase("ready");
  }

  async function analyze() {
    if (!file) {
      setError("Choose a PDF resume before analysing.");
      setPhase("error");
      return;
    }
    setPhase("running");
    setProgress(8);
    setStage(0);
    timer.current = window.setInterval(() => {
      setProgress((value) => {
        const next = Math.min(value + 9, 92);
        setStage(next > 60 ? 2 : next > 30 ? 1 : 0);
        return next;
      });
    }, 160);

    const result = await runSampleAnalysis(file);
    window.clearInterval(timer.current);
    if (!result.ok) {
      setPhase("error");
      setError(result.error);
      notify({ type: "error", title: "Analysis stopped", message: result.error });
      return;
    }
    setProgress(100);
    setStage(2);
    completeAnalysis(result);
    setPhase("done");
    notify({ type: "success", title: "Sample profile saved", message: result.notice });
  }

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Resume"
        title="Add a PDF, then attach the sample profile."
        text="Only text-based PDF resumes are accepted, up to 5 MB. This demo does not extract text from the file."
      />

      <section className="grid-2">
        <article className="card stack">
          <FileDrop
            file={file}
            error={error}
            disabled={phase === "running"}
            onFile={onFile}
            onClear={() => {
              setFile(null);
              setError("");
              setPhase("idle");
              setProgress(0);
            }}
          />
          {error ? <p className="field__error">{error}</p> : null}
          {phase === "running" ? (
            <div>
              <div className="spread">
                <span>{stages[stage]}</span>
                <strong>{progress}%</strong>
              </div>
              <div className="progress-track" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
          ) : null}
          <div className="row">
            <Button onClick={analyze} disabled={phase === "running" || !file}>
              {phase === "running" ? (
                <>
                  <Loader2 size={16} className="spin" /> Analysing
                </>
              ) : (
                "Analyze Resume"
              )}
            </Button>
            {!file ? (
              <span className="muted">Select a PDF to enable analysis.</span>
            ) : null}
          </div>
        </article>

        <article className="card stack">
          <p className="section-label">What this step does</p>
          <h3>A file check, not a parser.</h3>
          <p className="muted">
            SkillSync confirms the file is a PDF within the size limit. After you choose Analyze Resume, it stores the file name and size, then attaches the same sample skill profile every time. The PDF bytes are not uploaded and not read.
          </p>
          <div className="note">
            <strong>Supported file. </strong>
            Text-based PDF resumes only. Scanned image PDFs would need a parser later, and this demo does not accept other formats.
          </div>
          {workspace.resume ? (
            <div className="note">
              <strong>Saved in this browser. </strong>
              {workspace.resume.fileName} · {formatBytes(workspace.resume.fileSize)} · {formatWhen(workspace.resume.uploadedAt)}
              {workspace.analysisReady ? " Sample profile is attached." : ""}
            </div>
          ) : (
            <p className="muted">No resume metadata saved yet.</p>
          )}
        </article>
      </section>

      {phase === "done" || workspace.analysisReady ? (
        <article className="card spread">
          <div className="row">
            <CheckCircle2 color="#351C35" />
            <div>
              <strong>Sample skills are ready to compare.</strong>
              <p className="muted">Choose a role next, or open the gap view if you already selected one.</p>
            </div>
          </div>
          <div className="row">
            <Button to="/roles" size="sm">
              Select a role
            </Button>
            <Link to="/gap" className="btn btn--secondary btn--sm">
              View skill gap
            </Link>
          </div>
        </article>
      ) : null}

      {workspace.analysisReady ? (
        <div>
          <Button
            variant="danger"
            onClick={() => {
              clearAnalysis();
              setFile(null);
              setPhase("idle");
              setProgress(0);
              notify({ type: "info", title: "Analysis cleared", message: "Resume metadata and the sample profile were removed from this browser." });
            }}
          >
            Remove saved resume
          </Button>
        </div>
      ) : null}
    </div>
  );
}
