import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import ProgressRing from "../components/ProgressRing";
import EmptyState from "../components/EmptyState";
import { LearningChart, StatusDoughnut } from "../components/charts/SkillCharts";
import { useWorkspace } from "../context/WorkspaceContext";
import { usePageTitle } from "../hooks/useUi";
import { formatWhen } from "../utils/format";

export default function ProgressPage() {
  const { workspace, role, gap, progress } = useWorkspace();
  usePageTitle("Progress Tracking");

  if (!workspace.analysisReady || !role || !gap) {
    return (
      <div className="stack">
        <PageHeader
          eyebrow="Progress"
          title="Progress starts when a roadmap exists."
          text="Completion is the share of missing skills you mark as completed. It is not estimated from the resume."
        />
        <EmptyState
          title="No learning activity to chart"
          text="Attach the sample profile and select a role. Then change statuses on the roadmap to move these numbers."
          actionLabel={!workspace.analysisReady ? "Start with a resume" : "Choose a role"}
          to={!workspace.analysisReady ? "/resume" : "/roles"}
        />
      </div>
    );
  }

  const percentage = progress.total === 0 ? 100 : progress.percentage;
  const byPriority = ["High", "Medium", "Low"].map((priority) => {
    const items = progress.rows.filter((row) => row.priority === priority);
    const done = items.filter((row) => row.status === "Completed").length;
    return { priority, done, total: items.length };
  });

  return (
    <div className="stack">
      <PageHeader
        eyebrow={role.title}
        title={progress.total === 0 ? "This role has no open gaps." : `${percentage}% of the roadmap is completed.`}
        text="Mark a skill completed on the roadmap and this page updates from the same saved statuses."
      />

      <section className="grid-2">
        <article className="card">
          <div className="row">
            <ProgressRing value={percentage} size={168} caption="done" />
            <div>
              <p className="section-label">Overall completion</p>
              <h3>{progress.completed} of {progress.total} missing skills completed</h3>
              <p className="muted">In progress counts as started, and only completed skills raise the percentage.</p>
            </div>
          </div>
        </article>
        <div className="stack">
          <StatCard label="Completed" value={progress.completed} hint="Marked done" />
          <StatCard label="Ongoing" value={progress.ongoing} hint="In progress" />
          <StatCard label="Pending" value={progress.pending} hint="Not started" />
        </div>
      </section>

      <section className="grid-2">
        <article className="card">
          <p className="section-label">Status mix</p>
          <h3 style={{ margin: "6px 0 12px" }}>How the roadmap is distributed</h3>
          {progress.total === 0 ? <p>Nothing to chart.</p> : <StatusDoughnut progress={progress} />}
        </article>
        <article className="card">
          <p className="section-label">By priority</p>
          <h3 style={{ margin: "6px 0 12px" }}>Completed skills in each band</h3>
          <ul className="skill-list">
            {byPriority.map((band) => (
              <li key={band.priority}>
                <strong>{band.priority}</strong>
                <div className="weight">
                  <span style={{ width: band.total ? `${(band.done / band.total) * 100}%` : "0%" }} />
                </div>
                <span>
                  {band.done}/{band.total || 0}
                </span>
                <span className="muted">{band.total ? `${Math.round((band.done / band.total) * 100)}%` : "—"}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {progress.total > 0 ? (
        <article className="card">
          <p className="section-label">Learning progress</p>
          <h3 style={{ margin: "6px 0 8px" }}>Each roadmap skill</h3>
          <p className="muted" style={{ marginBottom: 12 }}>
            Not started sits near the start of the scale, in progress at the midpoint, and completed at the end.
          </p>
          <LearningChart rows={progress.rows} />
        </article>
      ) : null}

      <article className="card">
        <p className="section-label">Learning activity</p>
        <h3 style={{ margin: "6px 0 8px" }}>What changed in this workspace</h3>
        {workspace.activity.length === 0 ? (
          <p className="muted">Status changes and analysis steps will be listed here.</p>
        ) : (
          <ul className="activity">
            {workspace.activity.map((item) => (
              <li key={item.id}>
                <span className="dot" />
                <div>
                  <strong>{item.text}</strong>
                  <div className="muted">{formatWhen(item.at)}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </article>
    </div>
  );
}
