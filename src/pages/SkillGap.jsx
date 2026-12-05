import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ProgressRing from "../components/ProgressRing";
import SkillBadge from "../components/SkillBadge";
import EmptyState from "../components/EmptyState";
import { CategoryChart, LevelComparisonChart, MatchDoughnut } from "../components/charts/SkillCharts";
import { useWorkspace } from "../context/WorkspaceContext";
import { usePageTitle } from "../hooks/useUi";

const filters = ["All", "Detected", "Not found"];

export default function SkillGap() {
  const { workspace, role, gap } = useWorkspace();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  usePageTitle("Skill Gap Analysis");

  const rows = useMemo(() => {
    if (!gap) return [];
    const needle = query.trim().toLowerCase();
    return gap.skills.filter((skill) => {
      const statusOk =
        filter === "All" ||
        (filter === "Detected" && skill.detected) ||
        (filter === "Not found" && !skill.detected);
      const textOk = !needle || `${skill.name} ${skill.category}`.toLowerCase().includes(needle);
      return statusOk && textOk;
    });
  }, [gap, query, filter]);

  if (!workspace.analysisReady || !role || !gap) {
    return (
      <div className="stack">
        <PageHeader
          eyebrow="Analysis"
          title="The gap view needs a profile and a role."
          text="Both pieces are simulated in the browser. The page stays empty until they exist, so a zero score is never mistaken for a real result."
        />
        <EmptyState
          title={!workspace.analysisReady ? "No sample profile yet" : "No role selected"}
          text={
            !workspace.analysisReady
              ? "Upload a PDF on the resume page. Analysis will attach sample skills without reading the file."
              : "Pick Java Backend, Frontend, or Data Analyst to calculate a weighted match."
          }
          actionLabel={!workspace.analysisReady ? "Go to resume" : "Choose a role"}
          to={!workspace.analysisReady ? "/resume" : "/roles"}
        />
      </div>
    );
  }

  return (
    <div className="stack">
      <PageHeader
        eyebrow={role.title}
        title={`${gap.percentage}% of the role weight is covered.`}
        text="Detected means the skill is in the sample profile attached to your upload. Not found means it was absent from that profile."
        actions={
          <Link to="/roles" className="btn btn--secondary btn--sm">
            Change role
          </Link>
        }
      />

      <section className="grid-2">
        <article className="card">
          <div className="row" style={{ alignItems: "center" }}>
            <ProgressRing value={gap.percentage} size={168} />
            <div className="stack">
              <div>
                <p className="section-label">Overall match</p>
                <h3>
                  {gap.matched.length} matched · {gap.missing.length} missing
                </h3>
              </div>
              <p className="muted">
                The score is matched skill weight divided by total role weight, not a simple count of skills.
              </p>
            </div>
          </div>
        </article>
        <article className="card">
          <p className="section-label">Weight split</p>
          <h3 style={{ marginBottom: 8 }}>Matched weight versus gap</h3>
          <MatchDoughnut gap={gap} />
        </article>
      </section>

      <section className="grid-2">
        <article className="card">
          <p className="section-label">Detected in the sample profile</p>
          <div className="chip-row" style={{ marginTop: 12 }}>
            {gap.matched.map((skill) => (
              <SkillBadge key={skill.name} tone="match">
                {skill.name} · {skill.studentLevel}
              </SkillBadge>
            ))}
          </div>
        </article>
        <article className="card">
          <p className="section-label">Not found in the sample profile</p>
          <div className="chip-row" style={{ marginTop: 12 }}>
            {gap.missing.map((skill) => (
              <SkillBadge key={skill.name} tone="miss">
                {skill.name}
              </SkillBadge>
            ))}
          </div>
        </article>
      </section>

      <article className="card">
        <p className="section-label">Comparison</p>
        <h3 style={{ margin: "6px 0 8px" }}>Sample level against the role expectation</h3>
        <p className="muted" style={{ marginBottom: 12 }}>
          A missing skill is drawn at zero. The dark bar is the level the role definition expects.
        </p>
        <LevelComparisonChart gap={gap} />
      </article>

      <article className="card">
        <p className="section-label">Categories</p>
        <h3 style={{ margin: "6px 0 12px" }}>Matched and missing weight by category</h3>
        <CategoryChart gap={gap} />
      </article>

      <article className="card">
        <div className="spread" style={{ marginBottom: 12 }}>
          <div>
            <p className="section-label">Required skills</p>
            <h3>Weights and detection</h3>
          </div>
        </div>
        <div className="toolbar">
          <label className="search">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skills"
              aria-label="Search skills"
            />
          </label>
          <div className="chips">
            {filters.map((item) => (
              <button key={item} type="button" className={`chip${filter === item ? " is-on" : ""}`} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        {rows.length === 0 ? (
          <p className="muted">No skills match that filter.</p>
        ) : (
          <ul className="skill-list">
            {rows.map((skill) => (
              <li key={skill.name}>
                <div>
                  <strong>{skill.name}</strong>
                  <div className="muted">{skill.category}</div>
                </div>
                <div>
                  <div className="weight" title={`Weight ${skill.weight}`}>
                    <span style={{ width: `${skill.weight * 5}%` }} />
                  </div>
                  <small className="muted">Weight {skill.weight}</small>
                </div>
                <SkillBadge tone={skill.detected ? "match" : "miss"}>{skill.detected ? "Detected" : "Not found"}</SkillBadge>
                <span>{skill.detected ? `${skill.studentLevel}/100` : "—"}</span>
              </li>
            ))}
          </ul>
        )}
      </article>

      {gap.extras.length ? (
        <article className="card">
          <p className="section-label">Also on the sample profile</p>
          <p className="muted" style={{ margin: "8px 0 12px" }}>
            These skills were included in the sample profile and are not required for {role.title}.
          </p>
          <div className="chip-row">
            {gap.extras.map((skill) => (
              <SkillBadge key={skill.name}>
                {skill.name} · {skill.level}
              </SkillBadge>
            ))}
          </div>
        </article>
      ) : null}
    </div>
  );
}
