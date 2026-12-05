import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import ProgressRing from "../components/ProgressRing";
import EmptyState from "../components/EmptyState";
import SkillBadge from "../components/SkillBadge";
import { CategoryChart, MatchCountBar, MatchDoughnut } from "../components/charts/SkillCharts";
import { useAuth } from "../context/AuthContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { usePageTitle } from "../hooks/useUi";
import { formatWhen } from "../utils/format";

export default function Dashboard() {
  const { user } = useAuth();
  const { workspace, role, gap, progress } = useWorkspace();
  usePageTitle("Dashboard");
  const first = user?.name?.split(" ")[0] || "there";
  const learning = gap && progress.total === 0 ? 100 : gap ? progress.percentage : null;

  const steps = [];
  if (!workspace.analysisReady) {
    steps.push({
      to: "/resume",
      title: "Upload a PDF and attach the sample profile",
      text: "The analyzer explains the file check, then loads sample skills. It does not read the PDF.",
    });
  }
  if (!role) {
    steps.push({
      to: "/roles",
      title: "Select a career role",
      text: "Java Backend, Frontend, or Data Analyst. The match score needs a target.",
    });
  }
  if (gap && progress.rows.some((row) => row.status !== "Completed")) {
    const next = progress.rows.find((row) => row.status !== "Completed");
    steps.push({
      to: "/roadmap",
      title: `Continue with ${next.name}`,
      text: `${next.priority} priority · ${next.status}`,
    });
  }
  if (gap) {
    steps.push({
      to: "/progress",
      title: "Review learning progress",
      text: "Completion updates when roadmap statuses change.",
    });
  }

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Overview"
        title={`Welcome, ${first}.`}
        text="A quiet view of your latest sample analysis, role match, and what to study next."
      />

      <section className="grid-4">
        <StatCard label="Skill match" value={gap ? `${gap.percentage}%` : "—"} hint={role ? role.title : "Choose a role"} />
        <StatCard
          label="Skills identified"
          value={workspace.analysisReady ? workspace.detectedSkills.length : "—"}
          hint={workspace.analysisReady ? "Sample profile" : "No analysis yet"}
        />
        <StatCard label="Skills matched" value={gap ? gap.matched.length : "—"} hint={gap ? `of ${gap.skills.length} required` : "Waiting for a role"} />
        <StatCard
          label="Learning progress"
          value={learning === null ? "—" : `${learning}%`}
          hint={gap ? `${progress.completed} completed` : "Roadmap not ready"}
        />
      </section>

      <section className="grid-2">
        <article className="card">
          <p className="section-label">Profile summary</p>
          <div className="row" style={{ marginTop: 14 }}>
            <span className="avatar avatar--lg">{user.name.slice(0, 1)}</span>
            <div>
              <h3>{user.name}</h3>
              <p className="muted">{user.email}</p>
              <p className="muted">
                {workspace.profile.year}
                {workspace.profile.branch ? ` · ${workspace.profile.branch}` : ""}
              </p>
            </div>
          </div>
          <div className="chip-row" style={{ marginTop: 16 }}>
            <SkillBadge>{role ? role.title : "No role selected"}</SkillBadge>
            {workspace.profile.college ? <SkillBadge>{workspace.profile.college}</SkillBadge> : null}
          </div>
          <div style={{ marginTop: 18 }}>
            <Link to="/profile" className="link-out">
              Edit profile <ArrowRight size={16} />
            </Link>
          </div>
        </article>

        <article className="card">
          <p className="section-label">Latest skill match</p>
          {gap ? (
            <div className="row" style={{ marginTop: 12, alignItems: "center" }}>
              <ProgressRing value={gap.percentage} />
              <div>
                <h3>{role.title}</h3>
                <p className="muted">
                  {gap.matchedWeight} of {gap.totalWeight} skill weight is covered by the sample profile. {gap.missing.length} required skills were not found.
                </p>
              </div>
            </div>
          ) : (
            <EmptyState
              plain
              title="Match score is waiting"
              text="Upload a resume to attach the sample profile, then select a role. The percentage is calculated only from those two choices."
              actionLabel={workspace.analysisReady ? "Select a role" : "Go to resume"}
              to={workspace.analysisReady ? "/roles" : "/resume"}
            />
          )}
        </article>
      </section>

      {gap ? (
        <section className="grid-2">
          <article className="card">
            <p className="section-label">Match composition</p>
            <h3 style={{ margin: "6px 0 12px" }}>Matched weight and remaining gap</h3>
            <MatchDoughnut gap={gap} />
          </article>
          <article className="card">
            <p className="section-label">Skill counts</p>
            <h3 style={{ margin: "6px 0 12px" }}>Matched versus skills to improve</h3>
            <MatchCountBar gap={gap} />
          </article>
        </section>
      ) : null}

      {gap ? (
        <article className="card">
          <p className="section-label">Categories</p>
          <h3 style={{ margin: "6px 0 12px" }}>Where the role weight sits</h3>
          <CategoryChart gap={gap} />
        </article>
      ) : null}

      <section className="grid-2">
        <article className="card">
          <p className="section-label">Recent analysis</p>
          {workspace.analysisReady ? (
            <div className="stack" style={{ marginTop: 12 }}>
              <div>
                <strong>{workspace.resume?.fileName}</strong>
                <p className="muted">Sample profile attached {workspace.resume ? formatWhen(workspace.resume.uploadedAt) : ""}.</p>
              </div>
              <p>{gap ? `${gap.percentage}% match for ${role.title}.` : "Role not selected yet, so the match percentage is hidden."}</p>
              <div className="chip-row">
                {workspace.detectedSkills.slice(0, 6).map((skill) => (
                  <SkillBadge key={skill.name} tone="match">
                    {skill.name}
                  </SkillBadge>
                ))}
              </div>
              <Link to="/gap" className="link-out">
                Open skill gap <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <p className="muted" style={{ marginTop: 12 }}>
              No sample profile yet. The resume page will accept a PDF and then attach demo skills.
            </p>
          )}
        </article>
        <article className="card">
          <p className="section-label">Recommended next steps</p>
          <div className="next-steps" style={{ marginTop: 12 }}>
            {steps.map((step) => (
              <Link key={step.title} to={step.to}>
                <span>
                  <strong>{step.title}</strong>
                  <small className="muted" style={{ display: "block" }}>
                    {step.text}
                  </small>
                </span>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
