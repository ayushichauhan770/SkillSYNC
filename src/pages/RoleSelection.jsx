import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart3, Monitor, Search, Server } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import SkillBadge from "../components/SkillBadge";
import EmptyState from "../components/EmptyState";
import { roles } from "../data/roles";
import { useWorkspace } from "../context/WorkspaceContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks/useUi";

const icons = {
  "java-backend": Server,
  frontend: Monitor,
  "data-analyst": BarChart3,
};

export default function RoleSelection() {
  const { role, selectRole, workspace } = useWorkspace();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  usePageTitle("Career Roles");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return roles;
    return roles.filter((item) => {
      const haystack = `${item.title} ${item.summary} ${item.skills.map((skill) => skill.name).join(" ")}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [query]);

  function choose(item) {
    selectRole(item.id);
    notify({
      type: "success",
      title: "Role selected",
      message: workspace.analysisReady
        ? `${item.title} is now the target. The match uses the sample profile.`
        : `${item.title} is saved. Attach a sample profile to calculate the match.`,
    });
    navigate(workspace.analysisReady ? "/gap" : "/resume");
  }

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Roles"
        title="Choose the role you want to be ready for."
        text="Each card lists the skills used in the weighted comparison. You can switch roles later without losing roadmap statuses."
        actions={
          <label className="search">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search roles or skills"
              aria-label="Search roles or skills"
            />
          </label>
        }
      />
      {role ? <p className="note">Current target: <strong>{role.title}</strong></p> : null}
      {visible.length === 0 ? (
        <EmptyState title="No roles match that search" text="Try Java, React, SQL, or clear the search to see all three roles." />
      ) : (
        <section className="grid-3">
          {visible.map((item) => {
            const Icon = icons[item.id];
            const selected = role?.id === item.id;
            return (
              <article key={item.id} className={`role-card${selected ? " is-selected" : ""}`}>
                <div className="spread">
                  <div className="icon-blob" style={{ margin: 0 }}>
                    <Icon size={18} />
                  </div>
                  {selected ? <SkillBadge tone="match">Selected</SkillBadge> : null}
                </div>
                <div>
                  <p className="section-label">{item.focus}</p>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.summary}</p>
                <div className="chip-row">
                  {item.skills.map((skill) => (
                    <SkillBadge key={skill.name}>{skill.name}</SkillBadge>
                  ))}
                </div>
                <Button onClick={() => choose(item)} variant={selected ? "secondary" : "primary"}>
                  {selected ? "Keep this role" : "Select Role"}
                </Button>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
