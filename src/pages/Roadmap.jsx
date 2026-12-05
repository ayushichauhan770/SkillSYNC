import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import EmptyState from "../components/EmptyState";
import { useWorkspace } from "../context/WorkspaceContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks/useUi";
import { STATUS_OPTIONS } from "../utils/analysis";

const filters = ["All", ...STATUS_OPTIONS];

function priorityClass(priority) {
  return `pill pill--${priority.toLowerCase()}`;
}

export default function Roadmap() {
  const { workspace, role, gap, progress, setStatus } = useWorkspace();
  const { notify } = useToast();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  usePageTitle("Learning Roadmap");

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return progress.rows.filter((row) => {
      const statusOk = filter === "All" || row.status === filter;
      const textOk = !needle || row.name.toLowerCase().includes(needle);
      return statusOk && textOk;
    });
  }, [progress.rows, query, filter]);

  if (!workspace.analysisReady || !role || !gap) {
    return (
      <div className="stack">
        <PageHeader
          eyebrow="Roadmap"
          title="Your roadmap is built from missing skills."
          text="It appears after the sample profile and a target role are both saved in this browser."
        />
        <EmptyState
          title="Roadmap not available yet"
          text="Complete the resume step and choose a role. Only skills missing from the sample profile are added here."
          actionLabel={!workspace.analysisReady ? "Upload a resume" : "Select a role"}
          to={!workspace.analysisReady ? "/resume" : "/roles"}
        />
      </div>
    );
  }

  function update(skill, status) {
    if (skill.status === status) return;
    setStatus(skill.name, status);
    notify({ type: "success", title: "Status updated", message: `${skill.name} is now ${status}. Progress uses this status.` });
  }

  return (
    <div className="stack">
      <PageHeader
        eyebrow={role.title}
        title="A study list ordered by how much each gap is worth."
        text="High priority skills carry more of the role weight. Status changes are saved in this browser and move the progress score."
      />

      <section className="grid-3">
        <article className="stat">
          <span>Not started</span>
          <strong>{progress.pending}</strong>
        </article>
        <article className="stat">
          <span>In progress</span>
          <strong>{progress.ongoing}</strong>
        </article>
        <article className="stat">
          <span>Completed</span>
          <strong>{progress.completed}</strong>
        </article>
      </section>

      <article className="card">
        <div className="toolbar">
          <label className="search">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search missing skills"
              aria-label="Search missing skills"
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

        {progress.total === 0 ? (
          <p>The sample profile already covers every required skill for this role.</p>
        ) : rows.length === 0 ? (
          <p className="muted">Nothing matches that search or status.</p>
        ) : (
          rows.map((skill) => (
            <article key={skill.name} className="roadmap-item">
              <div className="order">{skill.order}</div>
              <div>
                <div className="row">
                  <strong>{skill.name}</strong>
                  <span className={priorityClass(skill.priority)}>{skill.priority}</span>
                </div>
                <p className="muted">Weight {skill.weight} · {skill.category}</p>
              </div>
              <div>
                <a className="link-out" href={skill.resource.url} target="_blank" rel="noreferrer">
                  {skill.resource.title} <ExternalLink size={14} />
                </a>
                <p className="muted">{skill.resource.provider}</p>
              </div>
              <div className="segmented" role="group" aria-label={`${skill.name} status`}>
                {STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={skill.status === status ? "is-on" : ""}
                    onClick={() => update(skill, status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </article>
          ))
        )}
      </article>
    </div>
  );
}
